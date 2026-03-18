import React, { useRef } from 'react'

const SearchBar = ({ ticker, setTicker, onAnalyze, loading }) => {
  const inputRef = useRef(null)

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !loading && ticker.trim()) {
      onAnalyze()
    }
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Input */}
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          ref={inputRef}
          type="text"
          value={ticker}
          onChange={(e) => setTicker(e.target.value.toUpperCase().replace(/[^A-Z0-9.]/g, ''))}
          onKeyDown={handleKeyDown}
          placeholder="Enter stock ticker — AAPL, TSLA, MSFT, NVDA..."
          maxLength={10}
          className="w-full pl-10 pr-4 py-3 bg-[#0d1420] border border-[#1a2535] rounded-lg text-white placeholder-gray-700 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20 font-mono text-sm tracking-widest transition-all"
          disabled={loading}
          autoFocus
        />
      </div>

      {/* Button */}
      <button
        onClick={onAnalyze}
        disabled={loading || !ticker.trim()}
        className="px-7 py-3 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:bg-[#0d1420] disabled:text-gray-700 disabled:border disabled:border-[#1a2535] disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-150 flex items-center justify-center gap-2 min-w-[160px]"
      >
        {loading ? (
          <>
            <svg className="animate-spin h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Analyzing...
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Analyze News
          </>
        )}
      </button>
    </div>
  )
}

export default SearchBar
