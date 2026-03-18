import React from 'react'

const StatsBar = ({ data }) => {
  const { ticker, total, sentiment_distribution: dist } = data
  const positive = dist.Positive || 0
  const neutral = dist.Neutral || 0
  const negative = dist.Negative || 0

  const getBias = () => {
    if (positive > negative + 1) return { label: 'Bullish', color: 'text-green-400' }
    if (negative > positive + 1) return { label: 'Bearish', color: 'text-red-400' }
    return { label: 'Mixed', color: 'text-gray-400' }
  }

  const bias = getBias()

  return (
    <div className="card p-4">
      <div className="flex flex-wrap items-center gap-5 sm:gap-8">
        {/* Ticker */}
        <div>
          <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest mb-0.5">Ticker</div>
          <div className="text-2xl font-bold text-white font-mono tracking-tight">{ticker}</div>
        </div>

        <div className="stat-divider" />

        {/* Articles */}
        <div>
          <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest mb-0.5">Articles</div>
          <div className="text-2xl font-bold text-white font-mono">{total}</div>
        </div>

        <div className="stat-divider" />

        {/* Overall bias */}
        <div>
          <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest mb-0.5">Bias</div>
          <div className={`text-2xl font-bold font-mono ${bias.color}`}>{bias.label}</div>
        </div>

        <div className="stat-divider hidden sm:block" />

        {/* Counts */}
        <div className="flex gap-5">
          <div className="text-center">
            <div className="text-[10px] font-semibold text-green-600 uppercase tracking-widest mb-0.5">Positive</div>
            <div className="text-xl font-bold text-green-400 font-mono">{positive}</div>
          </div>
          <div className="text-center">
            <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest mb-0.5">Neutral</div>
            <div className="text-xl font-bold text-gray-400 font-mono">{neutral}</div>
          </div>
          <div className="text-center">
            <div className="text-[10px] font-semibold text-red-600 uppercase tracking-widest mb-0.5">Negative</div>
            <div className="text-xl font-bold text-red-400 font-mono">{negative}</div>
          </div>
        </div>

        {/* Sentiment bar */}
        <div className="flex-1 min-w-[120px]">
          <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest mb-1.5">Distribution</div>
          <div className="flex h-2 rounded-full overflow-hidden bg-[#0d1420] gap-0.5">
            {positive > 0 && (
              <div
                className="bg-green-500 rounded-full transition-all duration-500"
                style={{ width: `${(positive / total) * 100}%` }}
              />
            )}
            {neutral > 0 && (
              <div
                className="bg-gray-600 rounded-full transition-all duration-500"
                style={{ width: `${(neutral / total) * 100}%` }}
              />
            )}
            {negative > 0 && (
              <div
                className="bg-red-500 rounded-full transition-all duration-500"
                style={{ width: `${(negative / total) * 100}%` }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsBar
