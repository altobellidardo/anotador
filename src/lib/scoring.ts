/** Special negative score (e.g. Pedro / cutting in Chinchon) that bypasses the zero floor. */
export const SPECIAL_PENALTY = -10

/**
 * Clamps a typed or edited round score.
 * - `positive === 'success'` (Berenjena): never goes below zero.
 * - `positive === 'danger'` (Pedro, Chinchon): allows only `SPECIAL_PENALTY` below zero.
 */
export function clampRoundScore(value: number, positive: 'success' | 'danger' = 'danger'): number {
  if (positive === 'success') return Math.max(0, value)
  if (value < 0 && value !== SPECIAL_PENALTY) {
    return value < SPECIAL_PENALTY ? SPECIAL_PENALTY : 0
  }
  return value
}

/** Applies a relative delta (+1, -1, +10, -10) using the danger-mode penalty floor. */
export function stepNumericRoundScore(current: number, delta: number): number {
  const next = current + delta
  if (next < 0 && next !== SPECIAL_PENALTY) {
    return delta === SPECIAL_PENALTY ? SPECIAL_PENALTY : 0
  }
  return next
}

/** Berenjena moves in fives: first press jumps to 5, then steps by 1. */
export const BERENJENA_STEP = 5

export function stepBerenjenaScore(current: number, direction: 'inc' | 'dec'): number {
  if (direction === 'inc') {
    return current + (current === 0 ? BERENJENA_STEP : 1)
  }
  return Math.max(0, current > BERENJENA_STEP ? current - 1 : 0)
}

/**
 * Calculates one round of El Pintor:
 * - Guessers: +1 if they guessed correctly, 0 otherwise.
 * - Painter:
 *   - 0 correct guesses -> -1
 *   - All guessers correct -> 0
 *   - Partial guesses -> +1 for each guesser who did NOT guess correctly
 */
export function calculatePainterRoundScores(
  playerIds: string[],
  painterId: string,
  guessedIds: ReadonlySet<string>
): Record<string, number> {
  const guesserIds = playerIds.filter((id) => id !== painterId)
  const correctCount = guesserIds.filter((id) => guessedIds.has(id)).length

  let painterScore = 0
  if (guesserIds.length > 0) {
    if (correctCount === 0) {
      painterScore = -1
    } else if (correctCount === guesserIds.length) {
      painterScore = 0
    } else {
      painterScore = guesserIds.length - correctCount
    }
  }

  const scores: Record<string, number> = {}
  for (const id of playerIds) {
    if (id === painterId) {
      scores[id] = painterScore
    } else {
      scores[id] = guessedIds.has(id) ? 1 : 0
    }
  }
  return scores
}
