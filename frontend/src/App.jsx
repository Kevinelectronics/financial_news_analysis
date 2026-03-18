import React, { useState } from 'react'
import axios from 'axios'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import NewsCard from './components/NewsCard'
import LoadingSpinner from './components/LoadingSpinner'
import FilterBar from './components/FilterBar'
import StatsBar from './components/StatsBar'
import SentimentChart from './components/SentimentChart'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const QUICK_TICKERS = ['AAPL', 'TSLA', 'MSFT', 'NVDA', 'GOOGL', 'META', 'AMZN', 'BTC']

export default function App() {
  const [ticker, setTicker] = useState('')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('All')

  const handleAnalyze = async (overrideTicker) => {
    const target = (overrideTicker || ticker).trim().toUpperCase()
    if (!target) return

    setLoading(true)
    setError(null)
    setData(null)
    setFilter('All')

    try {
      const res = await axios.get(`${API_BASE_URL}/api/news/${target}`)
      setData(res.data)
    } catch (err) {
      if (err.response?.status === 404) {
        setError(`No news found for "${target}". The ticker may be invalid or have no recent coverage.`)
      } else if (err.response?.status === 502) {
        setError('Could not reach the news data provider. Please try again in a moment.')
      } else {
        setError('An unexpected error occurred. Make sure the backend is running on port 8000.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleQuickTicker = (t) => {
    setTicker(t)
    handleAnalyze(t)
  }

  const filteredArticles =
    data?.articles?.filter((a) => filter === 'All' || a.sentiment === filter) || []

  return (
    <div className="min-h-screen bg-[#06090f] text-gray-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search */}
        <SearchBar
          ticker={ticker}
          setTicker={setTicker}
          onAnalyze={() => handleAnalyze()}
          loading={loading}
        />

        {/* Error */}
        {error && (
          <div className="mt-5 flex items-start gap-3 p-4 bg-red-900/15 border border-red-800/40 rounded-lg">
            <svg className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-red-400">{error}</p>
          </div>
        )}

        {/* Loading */}
        {loading && <LoadingSpinner />}

        {/* Results */}
        {data && !loading && (
          <div className="mt-8 space-y-5">
            <StatsBar data={data} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              {/* Articles column */}
              <div className="lg:col-span-2 space-y-4">
                <FilterBar
                  filter={filter}
                  setFilter={setFilter}
                  distribution={data.sentiment_distribution}
                />

                {filteredArticles.length > 0 ? (
                  <div className="space-y-3">
                    {filteredArticles.map((article, i) => (
                      <NewsCard key={i} article={article} index={i} />
                    ))}
                  </div>
                ) : (
                  <div className="card p-12 text-center">
                    <div className="text-3xl mb-3">🔍</div>
                    <p className="text-sm text-gray-500">No articles match this filter.</p>
                  </div>
                )}
              </div>

              {/* Chart column */}
              <div className="lg:col-span-1">
                <SentimentChart
                  distribution={data.sentiment_distribution}
                  ticker={data.ticker}
                />
              </div>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!data && !loading && !error && (
          <div className="mt-24 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center justify-center mb-5">
              <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>

            <h2 className="text-lg font-semibold text-gray-300">Enter a ticker to begin analysis</h2>
            <p className="mt-1.5 text-sm text-gray-600 max-w-md">
              Search any stock symbol to fetch the latest news and get AI-powered sentiment analysis, summaries, and keyword extraction.
            </p>

            {/* Quick picks */}
            <div className="mt-8">
              <p className="text-xs font-semibold text-gray-700 uppercase tracking-widest mb-3">
                Quick picks
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {QUICK_TICKERS.map((t) => (
                  <button
                    key={t}
                    onClick={() => handleQuickTicker(t)}
                    className="px-4 py-2 card border border-[#1a2535] rounded-lg text-sm font-mono text-blue-400/80 hover:border-blue-500/40 hover:text-blue-400 hover:bg-blue-500/5 transition-all"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Feature pills */}
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {[
                { icon: '🤖', label: 'AI Summaries' },
                { icon: '📊', label: 'Sentiment Analysis' },
                { icon: '🏷️', label: 'Keyword Extraction' },
                { icon: '📡', label: 'Live News Data' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-2 px-3 py-1.5 bg-[#0d1420] border border-[#1a2535] rounded-full text-xs text-gray-500">
                  <span>{icon}</span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1a2535] mt-16 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-700">
          <span>SentimentIQ — For informational purposes only. Not financial advice.</span>
          <span className="font-mono">OpenAI · EODHD · FastAPI · React</span>
        </div>
      </footer>
    </div>
  )
}
