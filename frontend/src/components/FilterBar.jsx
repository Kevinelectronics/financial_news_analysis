import React from 'react'

const FILTERS = ['All', 'Positive', 'Neutral', 'Negative']

const ACTIVE_STYLES = {
  All: 'border-blue-500/60 bg-blue-500/10 text-blue-300',
  Positive: 'border-green-600/60 bg-green-900/20 text-green-400',
  Neutral: 'border-gray-600/60 bg-gray-800/30 text-gray-300',
  Negative: 'border-red-600/60 bg-red-900/20 text-red-400',
}

const DOT_COLORS = {
  All: 'bg-blue-400',
  Positive: 'bg-green-500',
  Neutral: 'bg-gray-500',
  Negative: 'bg-red-500',
}

const FilterBar = ({ filter, setFilter, distribution }) => {
  const total = Object.values(distribution).reduce((a, b) => a + b, 0)

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest mr-1">
        Filter
      </span>
      {FILTERS.map((f) => {
        const isActive = filter === f
        const count = f === 'All' ? total : distribution[f] || 0

        return (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`
              inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-all duration-150
              ${isActive
                ? ACTIVE_STYLES[f]
                : 'border-[#1a2535] text-gray-500 hover:border-[#2a3d5a] hover:text-gray-400 bg-transparent'}
            `}
          >
            {isActive && <span className={`w-1.5 h-1.5 rounded-full ${DOT_COLORS[f]}`} />}
            {f}
            {count > 0 && (
              <span className="opacity-60 font-mono">({count})</span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export default FilterBar
