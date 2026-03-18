import React, { useState } from 'react'
import SentimentBadge from './SentimentBadge'

const formatDate = (dateStr) => {
  if (!dateStr) return null
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return dateStr
  }
}

const ConfidenceBadge = ({ confidence, sentiment }) => {
  if (confidence == null) return null
  const color =
    sentiment === 'Positive'
      ? 'text-green-400 bg-green-500/10'
      : sentiment === 'Negative'
      ? 'text-red-400 bg-red-500/10'
      : 'text-gray-400 bg-gray-500/10'
  return (
    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${color}`}>
      {confidence}% confidence
    </span>
  )
}

const isAnalysisFailed = (summary) =>
  summary?.startsWith('AI analysis unavailable') ||
  summary === 'Analysis could not be completed for this article.'

const NewsCard = ({ article }) => {
  const [summaryExpanded, setSummaryExpanded] = useState(false)
  const formattedDate = formatDate(article.date)
  const failed = isAnalysisFailed(article.summary)

  return (
    <article className="card card-hover p-5 group">
      {/* Top row: badge + meta + external link */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-2.5">
            <SentimentBadge sentiment={article.sentiment} />
            {!failed && (
              <ConfidenceBadge confidence={article.confidence} sentiment={article.sentiment} />
            )}
            {article.source && (
              <>
                <span className="text-gray-700">·</span>
                <span className="text-xs text-gray-500 font-mono truncate max-w-[180px]">
                  {article.source}
                </span>
              </>
            )}
            {formattedDate && (
              <>
                <span className="text-gray-700">·</span>
                <time className="text-xs text-gray-600">{formattedDate}</time>
              </>
            )}
          </div>

          {/* Title */}
          <h3 className="text-sm font-semibold text-gray-200 leading-snug group-hover:text-white transition-colors line-clamp-2">
            {article.title}
          </h3>
        </div>

        {/* External link */}
        {article.url && (
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 p-1.5 rounded text-gray-700 hover:text-blue-400 hover:bg-blue-500/10 transition-all"
            title="Open article"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        )}
      </div>

      {/* AI Summary block */}
      <div className={`mt-3.5 p-3.5 rounded-md border ${failed ? 'bg-yellow-500/5 border-yellow-500/20' : 'bg-[#080c14] border-[#131e2e]'}`}>
        <div className="flex items-center gap-1.5 mb-2">
          {failed ? (
            <svg className="w-3 h-3 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
            </svg>
          ) : (
            <svg className="w-3 h-3 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
            </svg>
          )}
          <span className={`text-[10px] font-bold uppercase tracking-widest ${failed ? 'text-yellow-500' : 'text-blue-500'}`}>
            {failed ? 'Analysis Error' : 'AI Summary'}
          </span>
        </div>
        <p className={`text-xs leading-relaxed ${failed ? 'text-yellow-600/80' : 'text-gray-400'} ${!summaryExpanded ? 'line-clamp-3' : ''}`}>
          {article.summary}
        </p>
        {!failed && article.summary?.length > 180 && (
          <button
            onClick={() => setSummaryExpanded(!summaryExpanded)}
            className="mt-1.5 text-[10px] text-blue-500/70 hover:text-blue-400 transition-colors"
          >
            {summaryExpanded ? 'Show less' : 'Show more'}
          </button>
        )}
      </div>

      {/* Keywords */}
      {article.keywords?.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {article.keywords.map((kw, i) => (
            <span key={i} className="tag">
              #{kw}
            </span>
          ))}
        </div>
      )}
    </article>
  )
}

export default NewsCard
