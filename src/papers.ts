export type Card = {
  id: string
  type: 'problem' | 'intuition' | 'mechanism' | 'example' | 'evidence' | 'limitation' | 'takeaway'
  title: string
  explanation: string
  toyExample: string | null
  source: { section: string; url: string }
}

export type Explainer = {
  schemaVersion: '1.0'
  paper: {
    id: string
    arxivId: string | null
    version: string
    title: string
    authors: string[]
    publishedDate: string | null
    sourceUrl: string
    fullTextUrl: string
    pdfUrl: string | null
    topics: string[]
    difficulty: 'beginner' | 'intermediate' | 'advanced'
    prerequisites: string[]
    oneLiner: string
  }
  cards: Card[]
  glossary: { term: string; definition: string }[]
  quiz: {
    id: string
    question: string
    options: [string, string, string]
    correctIndex: 0 | 1 | 2
    explanation: string
    cardId: string
  }[]
}

export const papers = Object.values(
  import.meta.glob<Explainer>('../content/papers/*.json', { eager: true, import: 'default' }),
)
