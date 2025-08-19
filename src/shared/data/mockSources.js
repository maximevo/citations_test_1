export const assets = {
  a1: {
    assetId: 'a1',
    assetType: 'pdf',
    url: 'https://example.com/mock/cohere-platform-overview.pdf',
    title: 'Cohere Platform Overview (Mock)',
    domain: 'cohere.com',
    pdf: {
      pages: 4,
      hits: [
        { page: 2, bbox: [0.17, 0.62, 0.42, 0.07], snippet: 'Enterprise-grade foundation models and tooling' },
        { page: 4, bbox: [0.12, 0.20, 0.60, 0.10], snippet: 'Example customer deployments and outcomes' },
      ],
    },
  },
  a2: {
    assetId: 'a2',
    assetType: 'web',
    url: 'https://finance.yahoo.com/news/mock-cohere-funding',
    title: 'Cohere raises $450M to scale enterprise AI (Mock)',
    domain: 'finance.yahoo.com',
    article: {
      title: 'Cohere raises fresh funding',
      paragraphs: [
        'Cohere announced a new round to accelerate its enterprise AI roadmap.',
        'The company emphasized privacy, security, and customer deployments across industries.',
        'Analysts say the funding positions Cohere among top foundation model providers.',
      ],
    },
    snippets: [
      'raises $450M to scale enterprise AI',
      'emphasized privacy and security',
    ],
  },
  a3: {
    assetId: 'a3',
    assetType: 'web',
    url: 'https://aibusiness.com/news/mock-cohere-telco',
    title: 'Telco pilots with Cohere expand across regions (Mock)',
    domain: 'aibusiness.com',
    article: {
      title: 'Telecom pilots expand',
      paragraphs: [
        'Multiple telecoms piloted retrieval augmented generation with Cohere.',
        'Reported outcomes include faster agent responses and reduced handling time.',
        'Several deployments are expected to move to production this year.',
      ],
    },
    snippets: [
      'telecoms piloted retrieval augmented generation',
      'reduced handling time',
    ],
  },
  a4: {
    assetId: 'a4',
    assetType: 'web',
    url: 'https://www.ft.com/content/mock-cohere-enterprise',
    title: 'Financial Times: Enterprise adoption of Cohere (Mock)',
    domain: 'ft.com',
    article: {
      title: 'Enterprises pick vendors with strong privacy',
      paragraphs: [
        'FT reports enterprises value privacy and data residency guarantees.',
        'Cohere is cited for enterprise-grade capabilities and fast support.',
        'Analysts mention productivity gains in developer workflows.',
      ],
    },
    snippets: [
      'enterprises value privacy and data residency',
      'enterprise-grade capabilities',
    ],
  },
}


