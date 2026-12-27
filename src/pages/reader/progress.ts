import type { Explainer } from '../../papers'

export function progressKey({ paper }: Explainer) {
  return `paper-companion:${paper.id}:${paper.version}:card`
}

export function readCardIndex(explainer: Explainer) {
  try {
    const cardId = localStorage.getItem(progressKey(explainer))
    return Math.max(0, explainer.cards.findIndex((card) => card.id === cardId))
  } catch {
    return 0
  }
}

export function saveCard(explainer: Explainer, id: string) {
  try {
    localStorage.setItem(progressKey(explainer), id)
  } catch {
    // The reader can still navigate when browser storage is unavailable.
  }
}
