import React from 'react'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const COLORS = {
  Positive: '#22c55e',
  Neutral: '#64748b',
  Negative: '#ef4444',
}

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    const { name, value } = payload[0]
    return (
      <div className="bg-[#0d1420] border border-[#1a2535] rounded-lg px-3 py-2 shadow-xl text-xs">
        <p className="font-semibold text-white">{name}</p>
        <p className="text-gray-400 mt-0.5">{value} article{value !== 1 ? 's' : ''}</p>
      </div>
    )
  }
  return null
}

const RADIAN = Math.PI / 180
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.08) return null
  const r = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + r * Math.cos(-midAngle * RADIAN)
  const y = cy + r * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

const SentimentChart = ({ distribution, ticker }) => {
  const chartData = Object.entries(distribution)
    .filter(([, v]) => v > 0)
    .map(([name, value]) => ({ name, value }))

  const total = chartData.reduce((s, d) => s + d.value, 0)

  if (chartData.length === 0) return null

  return (
    <div className="card p-5 sticky top-4">
      {/* Header */}
      <div className="mb-4">
        <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest mb-0.5">
          Sentiment Overview
        </div>
        <div className="text-sm font-bold text-gray-200 font-mono">{ticker}</div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={48}
            outerRadius={72}
            paddingAngle={3}
            dataKey="value"
            labelLine={false}
            label={renderCustomLabel}
          >
            {chartData.map((entry) => (
              <Cell
                key={entry.name}
                fill={COLORS[entry.name]}
                stroke="transparent"
                style={{ outline: 'none' }}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="mt-4 space-y-2.5 border-t border-[#1a2535] pt-4">
        {chartData.map(({ name, value }) => {
          const pct = Math.round((value / total) * 100)
          return (
            <div key={name} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                  style={{ backgroundColor: COLORS[name] }}
                />
                <span className="text-xs text-gray-400">{name}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-20 h-1 bg-[#1a2535] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${pct}%`, backgroundColor: COLORS[name] }}
                  />
                </div>
                <span className="text-xs font-mono text-gray-600 w-8 text-right">{pct}%</span>
                <span className="text-xs font-mono text-gray-500 w-4 text-right">{value}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer note */}
      <p className="mt-4 text-[10px] text-gray-700 leading-relaxed">
        Based on {total} article{total !== 1 ? 's' : ''} analyzed by AI. Sentiment reflects likely impact on {ticker} stock.
      </p>
    </div>
  )
}

export default SentimentChart
