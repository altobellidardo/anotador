export interface RankedItem<T> {
  item: T
  score: number
  /** Competition ranking: tied players share a puesto (1, 1, 3). */
  position: number
}

/**
 * Orders a copy of `items` by score without mutating the input, so the store
 * keeps its insertion order and only the scoreboard view is sorted. The sort
 * is stable, so players tied on score keep the order they were added in.
 */
export function rankByScore<T>(
  items: T[],
  scoreOf: (item: T) => number,
  direction: 'highest' | 'lowest'
): RankedItem<T>[] {
  const scored = items.map((item) => ({ item, score: scoreOf(item) }))

  scored.sort((a, b) => (direction === 'highest' ? b.score - a.score : a.score - b.score))

  let position = 1

  return scored.map((entry, index) => {
    if (index > 0 && entry.score !== scored[index - 1].score) {
      position = index + 1
    }

    return { ...entry, position }
  })
}
