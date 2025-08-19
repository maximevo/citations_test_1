import React, { useEffect, useRef, useState } from 'react'
import { LeftRailSource } from './LeftRailSource.jsx'
import { PdfRendererMock } from './PdfRendererMock.jsx'
import { WebRendererMock } from './WebRendererMock.jsx'

export function EnhancedPreviewPanel({ open, onClose, pill }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (open && closeButtonRef.current) closeButtonRef.current.focus()
    if (!open) setActiveIndex(0)
  }, [open])

  if (!open || !pill) return null
  const sources = pill.sources || []
  const active = sources[activeIndex]

  return (
    <div
      className="fixed inset-0 z-30 flex items-end justify-center bg-black/30 sm:items-center"
      onClick={(e) => { if (e.currentTarget === e.target) onClose?.() }}
    >
      <div className="relative mx-4 w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5" role="dialog" aria-modal="true" aria-labelledby="sources-title">
        <a
          type="button"
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md border bg-white text-gray-700 hover:bg-gray-50 z-20"
        >
          ×
        </a>
        <div className="flex h-[78vh] flex-col sm:flex-row">
          <div className="w-full shrink-0 border-r bg-gray-50/60 p-3 sm:w-96">
            <h2 id="sources-title" className="mb-1 text-xs uppercase tracking-wide text-gray-500">Sources</h2>
            {sources.map((s, i) => (
              <LeftRailSource key={s.asset.assetId} source={s} isActive={i === activeIndex} onClick={() => setActiveIndex(i)} />
            ))}
          </div>
          <div className="flex-1 p-4">
            {active?.asset?.assetType === 'pdf' ? (
              <PdfRendererMock asset={active.asset} />
            ) : (
              <WebRendererMock asset={active.asset} passages={active.passages} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}


