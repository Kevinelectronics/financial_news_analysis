import os
import json
import logging
import time
from openai import OpenAI
from typing import Dict, List

logger = logging.getLogger(__name__)

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

SYSTEM_PROMPT = """You are a senior equity research analyst at a top-tier investment bank. Your job is to assess the financial impact of news on stock prices.

Analyze the provided news article and return a JSON object with exactly these fields:
- "summary": 2-3 sentences explaining the article and its direct financial implications for the stock.
- "sentiment": Must be EXACTLY one of: "Positive", "Neutral", or "Negative".
  - Positive: news that will likely push the stock UP (earnings beat, new contracts, product launches, partnerships, buybacks, raised guidance, market share gains, regulatory approval)
  - Negative: news that will likely push the stock DOWN (earnings miss, lawsuits, fines, data breaches, leadership exits, guidance cuts, competition threats, macroeconomic headwinds)
  - Neutral: ONLY use when the article is completely unrelated to the stock OR has perfectly balanced positive and negative elements with no clear directional bias
- "keywords": Array of 3-5 lowercase financial terms or topics (e.g., "earnings beat", "ai investment", "regulatory risk")
- "confidence": Integer 0-100 indicating confidence in your sentiment classification

Rules:
- Always return valid JSON only. No markdown, no code blocks, no extra text.
- Be DECISIVE — most financial news has a clear directional impact. Avoid Neutral unless truly warranted.
- If only a title is available, use your financial expertise to infer the likely stock impact.
- Consider both direct and indirect effects on the company."""


def analyze_news_with_openai(news_item: Dict) -> Dict:
    """Send a news item to OpenAI for summary, sentiment, and keyword extraction."""
    title = news_item.get("title", "")
    description = news_item.get("description", "")
    ticker = news_item.get("ticker", "")

    ticker_context = f"Stock ticker being analyzed: {ticker}\n\n" if ticker else ""

    if description:
        user_content = f"{ticker_context}Title: {title}\n\nContent: {description[:2000]}"
    else:
        user_content = f"{ticker_context}Title: {title}"

    last_error = None
    for attempt in range(2):
        try:
            response = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": SYSTEM_PROMPT},
                    {"role": "user", "content": user_content},
                ],
                temperature=0.3,
                max_tokens=500,
                response_format={"type": "json_object"},
            )

            raw = response.choices[0].message.content
            result = json.loads(raw)
            return _validate_analysis(result)

        except Exception as e:
            last_error = e
            logger.error(f"OpenAI attempt {attempt + 1} failed for '{title[:60]}': {type(e).__name__}: {e}")
            if attempt == 0:
                time.sleep(1)

    logger.error(f"All OpenAI attempts failed for '{title[:60]}'. Last error: {last_error}")
    return {
        "summary": f"AI analysis unavailable. Error: {type(last_error).__name__}",
        "sentiment": "Neutral",
        "keywords": [],
        "confidence": 0,
    }


def aggregate_sentiment_results(analyzed_items: List[Dict]) -> Dict[str, int]:
    """Count the sentiment distribution across analyzed articles."""
    distribution = {"Positive": 0, "Neutral": 0, "Negative": 0}
    for item in analyzed_items:
        sentiment = item.get("sentiment", "Neutral")
        if sentiment in distribution:
            distribution[sentiment] += 1
    return distribution


def _validate_analysis(result: Dict) -> Dict:
    """Ensure the OpenAI response has the correct structure and valid values."""
    sentiment = result.get("sentiment", "Neutral")
    if sentiment not in ("Positive", "Neutral", "Negative"):
        sentiment = "Neutral"

    keywords = result.get("keywords", [])
    if not isinstance(keywords, list):
        keywords = []
    keywords = [str(k).strip().lower() for k in keywords[:5] if k]

    summary = result.get("summary", "").strip()
    if not summary:
        summary = "No summary available."

    confidence = result.get("confidence", 50)
    try:
        confidence = max(0, min(100, int(confidence)))
    except (ValueError, TypeError):
        confidence = 50

    return {
        "summary": summary,
        "sentiment": sentiment,
        "keywords": keywords,
        "confidence": confidence,
    }
