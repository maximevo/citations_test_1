import React, { useEffect, useState } from 'react'
import { mockDoc } from '../shared/data/mockDoc.js'
import { HighlightedParagraph } from './HighlightedParagraph.jsx'
import { CitationPill } from './CitationPill.jsx'
import { EnhancedPreviewPanel } from './EnhancedPreviewPanel.jsx'

export function App() {
  const [activeClaimIds, setActiveClaimIds] = useState([])
  const [panelForPill, setPanelForPill] = useState(null)

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setPanelForPill(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="mx-auto max-w-3xl p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{mockDoc.title}</h1>
        <p className="text-sm text-gray-600">All content and citations are mocked for demonstration purposes only.</p>
      </header>

      <main className="space-y-5">
        {mockDoc.paragraphs?.map((para) => (
          <div key={para.id} className="relative">
            <HighlightedParagraph parts={para.parts} activeClaimIds={activeClaimIds}>
              {(para.pills || []).map((pill) => (
                <CitationPill key={pill.pillId} pill={pill} setActiveClaimIds={setActiveClaimIds} onOpenBig={(pill) => setPanelForPill(pill)} />
              ))}
            </HighlightedParagraph>
          </div>
        ))}
      </main>

      <footer className="mt-10 border-t pt-4 text-xs text-gray-500">
        Tip: click a pill once to open a small preview (yellow highlights show relevant claims; use ←/→ or dots to switch sources). Click again or inside the preview to open the big panel. Click outside to close.
      </footer>

      <EnhancedPreviewPanel open={!!panelForPill} pill={panelForPill} onClose={() => setPanelForPill(null)} />
    </div>
  )
}


