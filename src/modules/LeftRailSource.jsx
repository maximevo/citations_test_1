import React from 'react'
import { cx } from '../shared/utils/cx.js'

export function LeftRailSource({ source, isActive, onClick }) {
  const first = source?.passages?.[0]
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={cx('w-full text-left rounded-lg border px-3 py-2 hover:bg-gray-50', isActive ? 'border-gray-800' : 'border-transparent')}
    >
      <div className="text-xs text-gray-500">{source.asset.domain}</div>
      <div className="truncate font-medium" title={source.asset.title}>{source.asset.title}</div>
      {first?.snippet && <div className="mt-1 line-clamp-2 text-sm text-gray-700">“{first.snippet}”</div>}
    </button>
  )
}


