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
