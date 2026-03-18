from pydantic import BaseModel
from typing import List, Optional, Dict


class AnalyzedArticle(BaseModel):
    title: str
    source: Optional[str] = None
    date: Optional[str] = None
    url: Optional[str] = None
    summary: str
    sentiment: str
    keywords: List[str]
    confidence: Optional[int] = None


class NewsAnalysisResponse(BaseModel):
    ticker: str
    total: int
    sentiment_distribution: Dict[str, int]
    articles: List[AnalyzedArticle]
