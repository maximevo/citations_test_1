import React from 'react'
import { cx } from '../shared/utils/cx.js'

export function PillHoverPreview({ sources = [], index = 0, onPrev, onNext, onSelectIndex, onClickInside, previewId, onMouseEnter, onMouseLeave }) {
  const src = sources?.[index]
  const first = src?.passages?.[0]
  const count = sources?.length || 0
  if (!src) return null
  return (
    <div
      id={previewId}
      className="absolute left-1/2 top-full z-30 mt-2 w-80 -translate-x-1/2 rounded-xl border bg-white p-3 shadow-xl ring-1 ring-black/5"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={(e) => {
        e.stopPropagation()
        onClickInside?.()
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-xs text-gray-500">{src.asset?.domain}</div>
          <div className="truncate text-sm font-medium" title={src.asset?.title}>
            {src.asset?.title}
          </div>
        </div>
        {count > 1 && (
          <div className="flex items-center gap-1 shrink-0">
            <button
              aria-label="Previous source"
              className="rounded-md border px-1.5 py-0.5 text-xs hover:bg-gray-50"
              onClick={(e) => { e.stopPropagation(); onPrev?.() }}
            >
              ◀
            </button>
            <div className="text-xs tabular-nums">{index + 1}/{count}</div>
            <button
              aria-label="Next source"
              className="rounded-md border px-1.5 py-0.5 text-xs hover:bg-gray-50"
              onClick={(e) => { e.stopPropagation(); onNext?.() }}
            >
              ▶
            </button>
          </div>
        )}
      </div>
      {first?.snippet && (
        <div className="mt-2 text-sm text-gray-700 line-clamp-3">“{first.snippet}”</div>
      )}
      {count > 1 && (
        <div className="mt-2 flex items-center justify-center gap-1">
          {sources.map((_, i) => (
            <button
              key={i}
              aria-label={`Show source ${i + 1}`}
              onClick={(e) => { e.stopPropagation(); onSelectIndex?.(i) }}
              className={cx('h-1.5 w-1.5 rounded-full', i === index ? 'bg-gray-900' : 'bg-gray-300')}
            />
          ))}
        </div>
      )}
    </div>
  )
}


