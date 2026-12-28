import './styles.css'
import { Analytics } from '@vercel/analytics/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Route, Routes, useParams } from 'react-router-dom'
import { papers } from './papers'
import { Library } from './pages/library/Library'
import { Reader } from './pages/reader/Reader'

function PaperRoute() {
  const { paperId } = useParams()
  const paper = papers.find(({ paper }) => paper.id === paperId)

  return paper ? <Reader key={paperId} explainer={paper} /> : (
    <main className="shell page" id="main-content">
      <h1>Paper not found</h1>
      <Link to="/">Back to library</Link>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="shell flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <Link to="/" className="brand">Paper Companion</Link>
          <a className="button button-primary button-mono" href={`${import.meta.env.BASE_URL}research-paper-explainer.zip`} download>Download skill</a>
        </div>
      </header>
      <Routes>
        <Route path="/" element={<Library />} />
        <Route path="/papers/:paperId" element={<PaperRoute />} />
        <Route path="*" element={<PaperRoute />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  </StrictMode>,
)
