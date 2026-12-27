const diagrams = {
  'query-key-value': {
    title: 'What one attention head does',
    steps: ['Compare the query with each key', 'Turn match scores into weights', 'Mix the values using those weights'],
  },
  'encoder-decoder': {
    title: 'How the Transformer builds a translation',
    steps: [
      'The encoder reads the whole input sentence',
      'The decoder uses the encoded input and the translation so far',
      'It predicts one more token, then repeats',
    ],
  },
}

export function TransformerDiagram({ cardId }: { cardId: string }) {
  if (cardId !== 'query-key-value' && cardId !== 'encoder-decoder') return null
  const { title, steps } = diagrams[cardId]

  return (
    <figure className="space-y-3 rounded-lg border border-line p-4">
      <figcaption className="text-sm font-semibold text-accent">{title}</figcaption>
      <ol className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
        {steps.map((step, index) => (
          <li key={step} className="flex flex-1 flex-col gap-1 rounded-lg bg-example p-3 text-sm">
            <span className="font-semibold text-accent">{index + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </figure>
  )
}
