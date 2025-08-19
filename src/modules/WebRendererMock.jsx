import React from 'react'

export function WebRendererMock({ asset, passages }) {
  const joined = asset.article?.paragraphs || []
  const marks = (passages || []).map((p) => p.snippet).filter(Boolean)

  const renderPara = (text, idx) => {
    let html = text
    for (const m of marks) {
      const safe = m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const rx = new RegExp(safe, 'i')
      html = html.replace(rx, (match) => `<mark class='bg-yellow-200'>${match}</mark>`)
    }
    return <p key={idx} className="mb-3" dangerouslySetInnerHTML={{ __html: html }} />
  }

  return (
    <div className="flex h-full w-full flex-col">
      <div className="mb-2 flex items-center justify-between text-sm text-gray-600">
        <div><span className="font-medium">Article</span> • {asset.domain}</div>
        <a href={asset.url} target="_blank" rel="noreferrer" className="rounded-md border px-2 py-1 text-xs hover:bg-gray-50">Open in new tab ↗</a>
      </div>
      <div className="h-[420px] w-full overflow-auto rounded-lg border bg-white p-4">
        <h3 className="mb-2 text-lg font-semibold">{asset.article?.title}</h3>
        {joined.map((p, i) => renderPara(p, i))}
      </div>
    </div>
  )
}


