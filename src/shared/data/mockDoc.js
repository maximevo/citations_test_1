import { assets } from './mockSources.js'

export const mockDoc = {
  title: 'Cohere: Quick Report (Mock)',
  paragraphs: [
    {
      id: 'p1',
      parts: [
        { id: 'p1t1', type: 'text', text: 'Cohere provides ' },
        { id: 'c1', type: 'claim', claimId: 'c1', text: 'enterprise-grade foundation models' },
        { id: 'p1t2', type: 'text', text: ' and tooling with a focus on ' },
        { id: 'c2', type: 'claim', claimId: 'c2', text: 'data privacy and residency' },
        { id: 'p1t3', type: 'text', text: '. Customers report improvements in ' },
        { id: 'c3', type: 'claim', claimId: 'c3', text: 'agent response time' },
        { id: 'p1t4', type: 'text', text: ' and overall developer productivity.' },
      ],
      pills: [
        {
          pillId: 'pill-p1-claim1',
          claimId: 'c1',
          sources: [
            { asset: assets.a1, passages: assets.a1.pdf.hits.slice(0, 1), score: 0.92 },
            { asset: assets.a3, passages: [{ snippet: assets.a3.snippets[0] }], score: 0.71 },
            { asset: assets.a2, passages: [{ snippet: assets.a2.snippets[1] }], score: 0.68 },
          ],
          totalSourceCount: 4,
        },
        {
          pillId: 'pill-p1-claim2',
          claimId: 'c2',
          sources: [
            { asset: assets.a4, passages: [{ snippet: assets.a4.snippets[0] }], score: 0.86 },
            { asset: assets.a2, passages: [{ snippet: assets.a2.snippets[1] }], score: 0.68 },
            { asset: assets.a1, passages: [{ snippet: assets.a1.pdf.hits[1]?.snippet }], score: 0.64 },
          ],
          totalSourceCount: 3,
        },
      ],
    },
    {
      id: 'p2',
      parts: [
        { id: 'p2t1', type: 'text', text: 'Recent reports indicate Cohere ' },
        { id: 'c4', type: 'claim', claimId: 'c4', text: 'raised $450M' },
        { id: 'p2t2', type: 'text', text: ' to accelerate enterprise AI, with early deployments in ' },
        { id: 'c5', type: 'claim', claimId: 'c5', text: 'telecom and financial services' },
        { id: 'p2t3', type: 'text', text: '.' },
      ],
      pills: [
        {
          pillId: 'pill-p2-claim1',
          claimId: 'c4',
          sources: [
            { asset: assets.a2, passages: [{ snippet: assets.a2.snippets[0] }], score: 0.88 },
            { asset: assets.a3, passages: [{ snippet: assets.a3.snippets[1] }], score: 0.63 },
            { asset: assets.a1, passages: [{ snippet: 'enterprise customers across industries' }], score: 0.52 },
          ],
          totalSourceCount: 3,
        },
        {
          pillId: 'pill-p2-claim2',
          claimId: 'c5',
          sources: [
            { asset: assets.a3, passages: [{ snippet: assets.a3.snippets[1] }], score: 0.83 },
            { asset: assets.a2, passages: [{ snippet: assets.a2.snippets[1] }], score: 0.60 },
          ],
          totalSourceCount: 2,
        },
      ],
    },
  ],
}


