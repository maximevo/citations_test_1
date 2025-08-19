import React, { useEffect, useRef, useState } from 'react'
import { PillHoverPreview } from './PillHoverPreview.jsx'

export function CitationPill({ pill, onOpenBig, setActiveClaimIds }) {
  const [showPreview, setShowPreview] = useState(false)
  const [sourceIndex, setSourceIndex] = useState(0)
  const containerRef = useRef(null)
  const leaveTimeoutRef = useRef(null)

  useEffect(() => {
    function handleDocClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowPreview(false)
        setActiveClaimIds([])
      }
    }
    document.addEventListener('click', handleDocClick)
    return () => document.removeEventListener('click', handleDocClick)
  }, [setActiveClaimIds])

  useEffect(() => {
    return () => {
      if (leaveTimeoutRef.current) {
        clearTimeout(leaveTimeoutRef.current)
        leaveTimeoutRef.current = null
      }
    }
  }, [])

  const openSmall = () => {
    setShowPreview(true)
    if (pill?.claimId) setActiveClaimIds([pill.claimId])
  }

  const toggleClick = () => {
    if (!showPreview) openSmall()
    else onOpenBig(pill)
  }

  const prev = () => {
    setSourceIndex((v) => {
      const nv = (v - 1 + (pill?.sources?.length || 1)) % (pill?.sources?.length || 1)
      // Keep the same claim highlighted while switching sources
      if (pill?.claimId) setActiveClaimIds([pill.claimId])
      return nv
    })
  }
  const next = () => {
    setSourceIndex((v) => {
      const nv = (v + 1) % (pill?.sources?.length || 1)
      // Keep the same claim highlighted while switching sources
      if (pill?.claimId) setActiveClaimIds([pill.claimId])
      return nv
    })
  }

  const handleMouseEnter = () => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current)
      leaveTimeoutRef.current = null
    }
    setShowPreview(true)
    if (pill?.claimId) setActiveClaimIds([pill.claimId])
  }

  const handleMouseLeave = (e) => {
    const nextTarget = e?.relatedTarget
    if (containerRef.current && nextTarget && containerRef.current.contains(nextTarget)) return
    if (leaveTimeoutRef.current) clearTimeout(leaveTimeoutRef.current)
    leaveTimeoutRef.current = setTimeout(() => {
      setShowPreview(false)
      setActiveClaimIds([])
    }, 300)
  }

  return (
    <span
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={(e) => { e.stopPropagation(); toggleClick() }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleClick(); return }
        if (!showPreview) return
        if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
        if (e.key === 'ArrowRight') { e.preventDefault(); next() }
        if (e.key === 'Escape') { e.preventDefault(); setShowPreview(false); setActiveClaimIds([]) }
      }}
      tabIndex={0}
      role="button"
      aria-haspopup="dialog"
      aria-expanded={showPreview}
      aria-controls={`preview-${pill?.pillId}`}
      aria-label="View sources for this claim"
      className="relative -mb-1 ml-2 inline-flex select-none items-center gap-1 rounded-full border bg-white/90 px-2 py-1 text-xs font-medium text-gray-800 shadow-sm hover:shadow cursor-pointer align-baseline"
      title="View sources"
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-gray-700" />
      <span>
        {(() => {
          const domain = pill?.sources?.[0]?.asset?.domain || 'Sources'
          const total = pill?.totalSourceCount ?? (pill?.sources?.length || 0)
          const more = Math.max(0, total - 1)
          return more > 0 ? `${domain} +${more}` : domain
        })()}
      </span>
      {showPreview && pill?.sources && (
        <PillHoverPreview
          sources={pill.sources}
          index={sourceIndex}
          onPrev={prev}
          onNext={next}
          onSelectIndex={(i) => {
            setSourceIndex(i)
            // Keep the same claim highlighted while switching sources
            if (pill?.claimId) setActiveClaimIds([pill.claimId])
          }}
          onClickInside={() => onOpenBig(pill)}
          previewId={`preview-${pill?.pillId}`}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        />
      )}
    </span>
  )
}


