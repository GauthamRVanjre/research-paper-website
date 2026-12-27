import { Link } from 'react-router-dom'
import { papers } from '../../papers'

export function Library() {
  return (
    <main id="main-content" className="shell page">
      <div className="library-intro">
        <h1>Research paper library</h1>
        <p>Read foundational AI papers one idea at a time, with worked examples and links to the original research.</p>
      </div>

      {papers.length ? (
        <ul className="paper-grid">
          {papers.map(({ paper, cards }) => (
            <li key={paper.id} className="paper-tile">
              <span className="tag self-start capitalize">{paper.difficulty}</span>
              <h2><Link to={`/papers/${paper.id}`}>{paper.title}</Link></h2>
              <p>{paper.oneLiner}</p>
              <p className="meta">{[paper.publishedDate?.slice(0, 4), ...paper.topics, `${cards.length} reading cards`].filter(Boolean).join(' · ')}</p>
              <Link className="button button-primary self-start" to={`/papers/${paper.id}`} aria-label={`Read ${paper.title}`}>Read paper <span aria-hidden="true">→</span></Link>
            </li>
          ))}
        </ul>
      ) : <p>Reviewed papers will appear here.</p>}
    </main>
  )
}
