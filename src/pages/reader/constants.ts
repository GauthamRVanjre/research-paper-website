import type { Card } from '../../papers'

export const CARD_LABELS: Record<Card['type'], string> = {
  problem: 'Problem',
  intuition: 'Intuition',
  mechanism: 'Mechanism',
  example: 'Example',
  evidence: 'Evidence',
  limitation: 'Limitation',
  takeaway: 'Takeaway',
}

export const SWIPE_MIN_DISTANCE = 50
