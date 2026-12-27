import { useState } from 'react'
import type { Explainer } from '../../papers'

type Props = {
  questions: Explainer['quiz']
  onReviewCard: (cardId: string) => void
}

export function Quiz({ questions, onReviewCard }: Props) {
  const [answers, setAnswers] = useState<Record<string, number>>({})

  return (
    <section className="reader-section" aria-labelledby="quiz">
      <h2 id="quiz" tabIndex={-1}>Check your understanding</h2>
      {questions.map((question, index) => {
        const answer = answers[question.id]
        return (
          <fieldset className="quiz-question" key={question.id}>
            <legend>{index + 1}. {question.question}</legend>
            {question.options.map((option, optionIndex) => (
              <label key={option} className="quiz-option">
                <input
                  type="radio"
                  name={question.id}
                  checked={answer === optionIndex}
                  onChange={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))}
                />
                {option}
              </label>
            ))}
            <div aria-live="polite">
              {answer !== undefined && (
                <div className="answer">
                  <p><strong>{answer === question.correctIndex ? 'Correct. ' : 'Incorrect. '}</strong>{question.explanation}</p>
                  <button className="text-button" onClick={() => onReviewCard(question.cardId)}>Review the related card</button>
                </div>
              )}
            </div>
          </fieldset>
        )
      })}
    </section>
  )
}
