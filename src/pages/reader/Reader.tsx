import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Explainer } from '../../papers'
import { CARD_LABELS, SWIPE_MIN_DISTANCE } from './constants'
import { TransformerDiagram } from './TransformerDiagram'
import { readCardIndex, saveCard } from './progress'
import { Quiz } from './Quiz'
import './quiz.css'

export function Reader({ explainer }: { explainer: Explainer }) {
  const { paper, cards, glossary, quiz, review } = explainer
  const [index, setIndex] = useState(() => readCardIndex(explainer))
  const [isQuizOpen, setIsQuizOpen] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const focusHeading = useRef<'card' | 'view' | null>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const card = cards[index]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useLayoutEffect(() => {
    if (focusHeading.current) {
      heading.current?.focus({ preventScroll: focusHeading.current === 'card' })
      focusHeading.current = null
    }
  }, [index, isQuizOpen])

  function showCard(next: number) {
    if (next < 0 || next >= cards.length) return
    if (index === next) {
      heading.current?.focus()
      return
    }

    focusHeading.current = 'card'
    setIndex(next)
    saveCard(explainer, cards[next].id)
  }

  function showQuiz(open: boolean) {
    focusHeading.current = 'view'
    setIsQuizOpen(open)
  }

  if (isQuizOpen) {
    return (
      <main id="main-content" className="shell page reader">
        <button type="button" className="quiz-back" onClick={() => showQuiz(false)}>
          ← Back to cards
        </button>
        <div className="quiz-intro">
          <p className="quiz-paper">{paper.title}</p>
          <h1 ref={heading} tabIndex={-1}>Quick Comprehension Quiz ({quiz.length} Questions)</h1>
          <p className="quiz-description">Choose one answer per question, then submit to check your understanding.</p>
        </div>
        <Quiz questions={quiz} />
      </main>
    )
  }

  return (
    <main id="main-content" className="shell page reader">
      <Link to="/" className="back-link">← Library</Link>
      <div className="reader-intro">
        <h1>{paper.title}</h1>
        <p className="meta">{paper.authors.join(', ')}</p>
        {paper.prerequisites.length > 0 && (
          <p className="meta"><strong>Helpful background</strong> · {paper.prerequisites.join(', ')}</p>
        )}
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a href={paper.fullTextUrl} target="_blank" rel="noopener">
            Manuscript <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a href="#glossary">Glossary</a>
        </div>
      </div>

      <section
        aria-label="Reading cards"
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            showCard(index + (event.key === 'ArrowRight' ? 1 : -1))
          }
        }}
      >
        <div className="card-progress">
          <label id="card-position" htmlFor="reading-progress">Card {index + 1} of {cards.length}</label>
          <progress id="reading-progress" value={index + 1} max={cards.length} />
        </div>
        <article
          key={card.id}
          className="lesson-card"
          tabIndex={0}
          aria-labelledby="card-title"
          onTouchStart={(event) => {
            const touch = event.touches[0]
            touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
          }}
          onTouchCancel={() => { touchStart.current = null }}
          onTouchEnd={(event) => {
            const start = touchStart.current
            touchStart.current = null
            if (!start || event.touches.length) return
            const touch = event.changedTouches[0]
            const x = touch.clientX - start.x
            const y = touch.clientY - start.y
            if (Math.abs(x) >= SWIPE_MIN_DISTANCE && Math.abs(x) > Math.abs(y)) {
              showCard(index + (x < 0 ? 1 : -1))
            }
          }}
        >
          <p className="category">{CARD_LABELS[card.type]}</p>
          <h2 id="card-title" ref={heading} tabIndex={-1} aria-describedby="card-position">{card.title}</h2>
          <p>{card.explanation}</p>
          {card.toyExample && <p className="example">{card.toyExample}</p>}
          {paper.id === '1706.03762' && <TransformerDiagram cardId={card.id} />}
          <a href={card.source.url} target="_blank" rel="noopener">
            Paper source · {card.source.section} <span className="sr-only">(opens in a new tab)</span>
          </a>
        </article>
        <div className="reader-controls">
          <button className="button" disabled={index === 0} onClick={() => showCard(index - 1)}>← Previous</button>
          {index === cards.length - 1
            ? <button type="button" className="button button-primary" onClick={() => showQuiz(true)}>Ready for quiz →</button>
            : <button className="button button-primary" onClick={() => showCard(index + 1)}>Next →</button>}
        </div>
      </section>

      <section className="reader-section" aria-labelledby="glossary">
        <h2 id="glossary" tabIndex={-1}>Glossary</h2>
        <dl>
          {glossary.map(({ term, definition }) => (
            <div key={term}><dt>{term}</dt><dd>{definition}</dd></div>
          ))}
        </dl>
      </section>
      {review.status === 'draft' && review.notes.length > 0 && (
        <section className="reader-section" aria-labelledby="review-notes">
          <h2 id="review-notes">Source notes</h2>
          <ul className="list-disc pl-5">{review.notes.map((note) => <li key={note}>{note}</li>)}</ul>
        </section>
      )}
    </main>
  )
}
