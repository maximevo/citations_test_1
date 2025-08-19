import React, { useEffect, useMemo, useRef, useState } from 'react'

export function PdfRendererMock({ asset }) {
  const hits = asset.pdf?.hits || []
  const totalPages = Math.max(asset.pdf?.pages || 1, ...hits.map((h) => h.page || 1))
  const pages = useMemo(() => Array.from({ length: totalPages }, (_, i) => i + 1), [totalPages])

  const [activeHitIndex, setActiveHitIndex] = useState(0)
  const [currentPage, setCurrentPage] = useState(hits?.[0]?.page || 1)
  const [zoom, setZoom] = useState(0.5)

  const containerRef = useRef(null)
  const pageRefs = useRef({})

  const sampleParagraphs = (
    asset.pdf?.paragraphs || [
      'This is a mocked PDF preview used to illustrate how highlighted regions would appear on a page.',
      'The actual PDF text is not rendered in this demo; instead we show placeholder paragraphs to give a sense of layout.',
      'Enterprise-grade models, privacy, and data residency controls are typical topics discussed in platform overviews.',
      'Additional sections would normally span multiple pages including diagrams and tables that are not rendered here.',
      'Use the source list on the left to switch between different assets and preview their relevant pages.',
    ]
  )

  const goToHit = (indexDelta = 1) => {
    if (!hits.length) return
    setActiveHitIndex((prev) => {
      const next = (prev + indexDelta + hits.length) % hits.length
      const targetPage = hits[next]?.page || 1
      const el = pageRefs.current[targetPage]
      const scroller = containerRef.current
      if (el && scroller) {
        scroller.scrollTo({ top: el.offsetTop - 12, behavior: 'smooth' })
      }
      return next
    })
  }

  useEffect(() => {
    const scroller = containerRef.current
    if (!scroller) return
    const handler = () => {
      const scrollTop = scroller.scrollTop
      let bestPage = 1
      let bestDist = Infinity
      for (const p of pages) {
        const el = pageRefs.current[p]
        if (!el) continue
        const top = el.offsetTop
        const height = el.offsetHeight
        const center = top + height / 2
        const dist = Math.abs(center - (scrollTop + scroller.clientHeight / 2))
        if (dist < bestDist) { bestDist = dist; bestPage = p }
      }
      setCurrentPage(bestPage)
    }
    handler()
    scroller.addEventListener('scroll', handler)
    return () => scroller.removeEventListener('scroll', handler)
  }, [pages])

  useEffect(() => {
    // Auto-scroll to the first relevant page on mount/asset change
    if (!hits.length) return
    const targetPage = hits[0]?.page || 1
    const scroller = containerRef.current
    const scrollNow = () => {
      const el = pageRefs.current[targetPage]
      if (el && scroller) scroller.scrollTo({ top: el.offsetTop - 12 })
    }
    // Wait a tick for refs/layout
    const id = requestAnimationFrame(scrollNow)
    return () => cancelAnimationFrame(id)
  }, [asset, hits])

  return (
    <div className="flex h-full w-full flex-col">
      <div className="mb-2 flex items-center justify-between text-sm text-gray-600 pr-12">
        <div><span className="font-medium">PDF</span> • Page {currentPage} of {pages.length}</div>
        <div className="flex items-center gap-2">
          <button type="button" className="rounded-md border px-2 py-1 text-xs hover:bg-gray-50" onClick={() => setZoom((z) => Math.max(0.25, Math.round((z - 0.1) * 10) / 10))}>−</button>
          <div className="w-14 text-center text-xs tabular-nums">{Math.round(zoom * 100)}%</div>
          <button type="button" className="rounded-md border px-2 py-1 text-xs hover:bg-gray-50" onClick={() => setZoom((z) => Math.min(3, Math.round((z + 0.1) * 10) / 10))}>＋</button>
          <a href={asset.url} target="_blank" rel="noreferrer" className="ml-2 rounded-md border px-2 py-1 text-xs hover:bg-gray-50">Open in new tab ↗</a>
        </div>
      </div>
      <div ref={containerRef} className="flex-1 min-h-0 w-full overflow-auto rounded-lg border bg-gray-100 p-3">
        <div className="mx-auto max-w-3xl">
          {pages.map((p) => {
            const pageSnippets = hits.filter((h) => (h.page || 1) === p).map((h) => h.snippet).filter(Boolean)
            const hasHits = pageSnippets.length > 0
            const isActive = hasHits && (hits[activeHitIndex]?.page || 1) === p
            return (
              <div key={p} ref={(el) => { if (el) pageRefs.current[p] = el }} className="relative mb-4 rounded-sm bg-white shadow" style={{ aspectRatio: '8.5 / 11', width: `${720 * zoom}px`, maxWidth: 'none', marginLeft: 'auto', marginRight: 'auto' }}>
                <div className="absolute inset-0 p-[8%] text-gray-800 overflow-hidden" style={{ fontSize: `${12 * zoom}px`, lineHeight: `${24 * zoom}px` }}>
                  <h4 className="mb-2 text-sm font-semibold">{asset.title} — Page {p}</h4>
                  {sampleParagraphs.map((t, i) => (
                    <p key={i} className="mb-2 text-gray-700">{t}</p>
                  ))}
                </div>
                {hasHits && (
                  <div
                    title={pageSnippets.join(' • ')}
                    className={isActive ? 'absolute inset-0 rounded-sm bg-yellow-300/60 ring-2 ring-yellow-600/60' : 'absolute inset-0 rounded-sm bg-yellow-300/30 ring-1 ring-yellow-600/30'}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>
      <div className="mt-2 flex items-center justify-center text-sm text-gray-700">
        <div className="flex items-center gap-3">
          {hits.length > 0 && (
            <>
              <button type="button" className="rounded-md border px-3 py-1 text-xs hover:bg-gray-50" onClick={() => goToHit(-1)}>Previous</button>
              <div className="text-xs">Relevant passage {activeHitIndex + 1} out of {hits.length}</div>
              <button type="button" className="rounded-md border px-3 py-1 text-xs hover:bg-gray-50" onClick={() => goToHit(1)}>Next</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}


