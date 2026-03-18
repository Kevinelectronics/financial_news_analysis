import time
import logging
from concurrent.futures import ThreadPoolExecutor, as_completed
from fastapi import APIRouter, HTTPException, Query
from services.eodhd import fetch_news
from services.openai_service import analyze_news_with_openai, aggregate_sentiment_results
from models.schemas import NewsAnalysisResponse, AnalyzedArticle

logger = logging.getLogger(__name__)
router = APIRouter()

# Simple in-memory cache: { cache_key: (timestamp, result) }
_cache: dict = {}
CACHE_TTL_SECONDS = 300  # 5 minutes


@router.get("/news/{ticker}", response_model=NewsAnalysisResponse)
async def get_news_analysis(
    ticker: str,
    limit: int = Query(default=10, ge=1, le=20, description="Number of articles to fetch"),
):
    """Fetch and AI-analyze the latest news for a given stock ticker."""
    ticker = ticker.upper().strip()
    cache_key = f"{ticker}_{limit}"

    # Return cached result if still fresh
    if cache_key in _cache:
        cached_at, cached_result = _cache[cache_key]
        if time.time() - cached_at < CACHE_TTL_SECONDS:
            logger.info(f"Cache hit for {cache_key}")
            return cached_result

    # Fetch raw news from EODHD
    try:
        raw_news = fetch_news(ticker, limit)
    except Exception as e:
        logger.error(f"EODHD fetch failed for {ticker}: {e}")
        raise HTTPException(status_code=502, detail=f"Failed to fetch news from EODHD: {str(e)}")

    if not raw_news:
        raise HTTPException(
            status_code=404,
            detail=f"No news articles found for ticker '{ticker}'. Please verify the symbol.",
        )

    # Analyze articles concurrently with OpenAI (up to 5 parallel calls)
    logger.info(f"Analyzing {len(raw_news)} articles for {ticker} with OpenAI...")
    results_map: dict = {}

    with ThreadPoolExecutor(max_workers=5) as executor:
        future_to_index = {
            executor.submit(analyze_news_with_openai, item): i
            for i, item in enumerate(raw_news)
        }
        for future in as_completed(future_to_index):
            idx = future_to_index[future]
            try:
                results_map[idx] = future.result()
            except Exception as e:
                logger.error(f"Unexpected error analyzing article {idx}: {e}")
                results_map[idx] = {
                    "summary": "Analysis could not be completed for this article.",
                    "sentiment": "Neutral",
                    "keywords": [],
                    "confidence": 0,
                }

    analyzed_articles = []
    for i, item in enumerate(raw_news):
        analysis = results_map.get(i, {"summary": "N/A", "sentiment": "Neutral", "keywords": [], "confidence": 0})
        analyzed_articles.append(
            AnalyzedArticle(
                title=item["title"],
                source=item.get("source", ""),
                date=item.get("date", ""),
                url=item.get("url", ""),
                summary=analysis["summary"],
                sentiment=analysis["sentiment"],
                keywords=analysis["keywords"],
                confidence=analysis.get("confidence"),
            )
        )

    distribution = aggregate_sentiment_results([a.model_dump() for a in analyzed_articles])
    logger.info(f"Done. Distribution for {ticker}: {distribution}")

    result = NewsAnalysisResponse(
        ticker=ticker,
        total=len(analyzed_articles),
        sentiment_distribution=distribution,
        articles=analyzed_articles,
    )

    _cache[cache_key] = (time.time(), result)
    return result


@router.delete("/news/cache/{ticker}")
async def clear_cache(ticker: str):
    """Clear cached results for a specific ticker."""
    ticker = ticker.upper().strip()
    removed = [k for k in list(_cache.keys()) if k.startswith(ticker)]
    for k in removed:
        del _cache[k]
    return {"message": f"Cleared {len(removed)} cached entries for {ticker}"}
