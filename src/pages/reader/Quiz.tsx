import { useState } from 'react'
import type { Explainer } from '../../papers'

const OPTION_LETTERS = ['A', 'B', 'C']

export function Quiz({ questions }: { questions: Explainer['quiz'] }) {
  const [answers, setAnswers] = useState<Partial<Record<string, number>>>({})
  const [submittedAnswers, setSubmittedAnswers] = useState<typeof answers>({})
  const answeredCount = Object.keys(answers).length

  return (
    <form
      className="space-y-6"
      onSubmit={(event) => {
        event.preventDefault()
        setSubmittedAnswers(answers)
      }}
    >
      {questions.map((question, index) => {
        const answer = answers[question.id]
        const submittedAnswer = submittedAnswers[question.id]
        const showResult = submittedAnswer !== undefined
        const isCorrect = submittedAnswer === question.correctIndex
        return (
          <div className="quiz-card" key={question.id}>
            <fieldset className="min-w-0">
              <legend className="quiz-legend">
                <span className="quiz-number" aria-hidden="true">{index + 1}</span>
                {question.question}
              </legend>
              <div className="quiz-options">
                {question.options.map((option, optionIndex) => (
                  <label key={optionIndex} className="quiz-option">
                    <input
                      className="sr-only"
                      type="radio"
                      name={question.id}
                      required
                      checked={answer === optionIndex}
                      onChange={() => {
                        setAnswers((current) => ({ ...current, [question.id]: optionIndex }))
                        setSubmittedAnswers((current) => ({ ...current, [question.id]: undefined }))
                      }}
                    />
                    <span className="quiz-letter" aria-hidden="true">{OPTION_LETTERS[optionIndex]}</span>
                    <span>{option}</span>
                  </label>
                ))}
                <div aria-live="polite">
                  {showResult && (
                    <div className="answer" data-correct={isCorrect}>
                      <p><strong>{isCorrect ? 'Correct' : 'Incorrect'}</strong></p>
                      {!isCorrect && <p><strong>Correct answer:</strong> {OPTION_LETTERS[question.correctIndex]}. {question.options[question.correctIndex]}</p>}
                      <p>{question.explanation}</p>
                    </div>
                  )}
                </div>
              </div>
            </fieldset>
          </div>
        )
      })}
      <div className="quiz-actions">
        <p role="status">{answeredCount} of {questions.length} answered</p>
        <button type="submit" className="button button-primary button-mono">Submit Answers</button>
      </div>
    </form>
  )
}
