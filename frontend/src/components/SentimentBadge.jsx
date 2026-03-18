import React from 'react'

const CONFIG = {
  Positive: {
    container: 'bg-green-900/25 border-green-700/40 text-green-400',
    dot: 'bg-green-500',
    icon: '▲',
  },
  Neutral: {
    container: 'bg-gray-800/40 border-gray-700/40 text-gray-400',
    dot: 'bg-gray-500',
    icon: '●',
  },
  Negative: {
    container: 'bg-red-900/25 border-red-700/40 text-red-400',
    dot: 'bg-red-500',
    icon: '▼',
  },
}

const SentimentBadge = ({ sentiment, size = 'sm' }) => {
  const cfg = CONFIG[sentiment] || CONFIG.Neutral
  const isLg = size === 'lg'

  return (
    <span
      className={`inline-flex items-center gap-1.5 border rounded font-semibold tracking-wide
        ${cfg.container}
        ${isLg ? 'px-3 py-1.5 text-sm' : 'px-2 py-0.5 text-xs'}
      `}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${cfg.dot}`} />
      {sentiment}
    </span>
  )
}

export default SentimentBadge
