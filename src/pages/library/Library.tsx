import { Link } from 'react-router-dom'
import { papers } from '../../papers'
import { FIRST_READ_PAPER_IDS, READING_CATEGORIES } from './constants'

export function Library() {
  return (
    <main id="main-content" className="shell page">
      <div className="library-intro">
        <h1>Research paper library</h1>
        <p>Read foundational AI papers one idea at a time, with worked examples and links to the original research.</p>
      </div>

      <div className="space-y-10">
        {READING_CATEGORIES.map(({ id, label }) => {
          const entries = papers.filter(({ paper }) => {
            const category = FIRST_READ_PAPER_IDS.has(paper.id) ? 'first-read' : paper.difficulty
            return category === id
          })
          if (!entries.length) return null

          return (
            <section key={id} aria-labelledby={id} className="space-y-4">
              <h2 id={id}>{label}</h2>
              <ul className="paper-grid">
                {entries.map(({ paper, cards }) => (
                  <li key={paper.id} className="paper-tile">
                    <h3 className="font-display text-xl leading-snug font-semibold tracking-tight">
                      <Link to={`/papers/${paper.id}`}>{paper.title}</Link>
                    </h3>
                    <p>{paper.oneLiner}</p>
                    <p className="meta">{[paper.publishedDate?.slice(0, 4), ...paper.topics, `${cards.length} reading cards`].filter(Boolean).join(' · ')}</p>
                    <Link className="button button-primary mt-auto self-start" to={`/papers/${paper.id}`} aria-label={`Read ${paper.title}`}>Read paper <span aria-hidden="true">→</span></Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
      {papers.length === 0 && <p>No papers are available yet.</p>}
    </main>
  )
}
