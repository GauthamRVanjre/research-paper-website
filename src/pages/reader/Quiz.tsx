import { useState } from 'react'
import type { Explainer } from '../../papers'

export function Quiz({ questions }: { questions: Explainer['quiz'] }) {
  const [answers, setAnswers] = useState<Record<string, number>>({})

  return (
    <div className="space-y-4">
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
                </div>
              )}
            </div>
          </fieldset>
        )
      })}
    </div>
  )
}
