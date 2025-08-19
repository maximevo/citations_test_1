import React from 'react'
import { cx } from '../shared/utils/cx.js'

export function HighlightedParagraph({ parts, activeClaimIds, children }) {
  return (
    <p className="text-gray-900 leading-7">
      {parts?.map((part) => {
        if (part.type === 'text') {
          return <span key={part.id}>{part.text}</span>
        }
        const isActive = (activeClaimIds || []).includes(part.claimId)
        return (
          <span
            key={part.id}
            data-claim-id={part.claimId}
            className={cx('rounded-sm px-0.5 transition-colors', isActive ? 'bg-yellow-200' : 'bg-transparent')}
          >
            {part.text}
          </span>
        )
      })}
      <span className="ml-2 inline-flex items-center gap-1 align-baseline">{children}</span>
    </p>
  )
}


