import React from 'react'

const Header = () => {
  return (
    <header className="border-b border-[#1a2535] bg-[#0a0e1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo + Title */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-blue-500/15 border border-blue-500/25 rounded-md flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <span className="text-sm font-bold text-white tracking-tight">SentimentIQ</span>
              <span className="hidden sm:inline ml-2 text-xs text-gray-600 font-mono">
                Financial News Analysis
              </span>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4 text-xs text-gray-600">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                OpenAI GPT-4o Mini
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                EODHD Data
              </span>
            </div>
            <div
              className="flex items-center gap-1.5 text-xs text-gray-600"
              title="System online"
            >
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="hidden sm:block">Live</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
