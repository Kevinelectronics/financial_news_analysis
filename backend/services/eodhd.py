import os
import html
import requests
from urllib.parse import urlparse
from typing import List, Dict

EODHD_API_KEY = os.getenv("EODHD_API_KEY")
EODHD_BASE_URL = "https://eodhd.com/api"


def fetch_news(ticker: str, limit: int = 10) -> List[Dict]:
    """Fetch latest news for a given stock ticker from EODHD API."""
    url = f"{EODHD_BASE_URL}/news"
    params = {
        "s": ticker,
        "api_token": EODHD_API_KEY,
        "limit": limit,
        "fmt": "json",
    }

    response = requests.get(url, params=params, timeout=15)
    response.raise_for_status()

    data = response.json()

    if not data or not isinstance(data, list):
        return []

    return [_normalize_article(item, ticker) for item in data if item.get("title")]


def _normalize_article(item: Dict, ticker: str = "") -> Dict:
    """Normalize a raw EODHD article into a consistent structure."""
    raw_url = item.get("link", "")
    source = _extract_source(raw_url) or item.get("source", "Unknown")

    # Try all possible content fields, decode HTML entities
    content_raw = (
        item.get("content", "")
        or item.get("text", "")
        or item.get("description", "")
        or ""
    )
    summary_raw = item.get("summary", "") or ""

    # Use the longer of content vs summary, decoded
    content = html.unescape(content_raw).strip()
    summary = html.unescape(summary_raw).strip()
    description = content if len(content) >= len(summary) else summary

    # Trim to 2000 chars for OpenAI
    description = description[:2000]

    return {
        "title": html.unescape(item.get("title", "")),
        "source": source,
        "date": item.get("date", ""),
        "url": raw_url,
        "description": description,
        "ticker": ticker,
    }


def _extract_source(url: str) -> str:
    """Extract clean domain name from a URL."""
    try:
        netloc = urlparse(url).netloc
        return netloc.replace("www.", "") if netloc else ""
    except Exception:
        return ""
