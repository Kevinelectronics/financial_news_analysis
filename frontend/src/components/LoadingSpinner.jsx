import React from 'react'

const steps = [
  { icon: '📡', label: 'Fetching news from EODHD' },
  { icon: '🤖', label: 'Analyzing with OpenAI' },
  { icon: '📊', label: 'Building sentiment report' },
]

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-6">
      {/* Spinner */}
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 border-2 border-[#1a2535] rounded-full" />
        <div className="absolute inset-0 border-2 border-transparent border-t-blue-500 rounded-full animate-spin" />
        <div className="absolute inset-2 border-2 border-transparent border-t-blue-400/40 rounded-full animate-spin" style={{ animationDuration: '1.5s', animationDirection: 'reverse' }} />
      </div>

      {/* Label */}
      <div className="text-center">
        <p className="text-sm font-semibold text-gray-300">Fetching & Analyzing News</p>
        <p className="text-xs text-gray-600 mt-1">This may take a few seconds...</p>
      </div>

      {/* Step indicators */}
      <div className="flex flex-col gap-2 mt-2">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-2.5 text-xs text-gray-600">
            <span>{step.icon}</span>
            <span>{step.label}</span>
            <div
              className="h-px flex-1 bg-gradient-to-r from-blue-500/20 to-transparent animate-pulse"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          </div>
        ))}
      </div>

      {/* Equalizer bars */}
      <div className="flex items-end gap-1 h-8">
        {[3, 5, 4, 6, 3, 5, 4, 5, 3].map((h, i) => (
          <div
            key={i}
            className="w-1 bg-blue-500/40 rounded-full animate-pulse"
            style={{
              height: `${h * 4}px`,
              animationDelay: `${i * 0.1}s`,
              animationDuration: '0.8s',
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default LoadingSpinner
