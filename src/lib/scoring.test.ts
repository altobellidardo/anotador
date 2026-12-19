import { describe, expect, it } from 'bun:test'
import {
  BERENJENA_STEP,
  SPECIAL_PENALTY,
  clampRoundScore,
  stepBerenjenaScore,
  stepNumericRoundScore
} from './scoring'

describe('clampRoundScore', () => {
  it('never goes below zero in success mode (Berenjena)', () => {
    expect(clampRoundScore(-5, 'success')).toBe(0)
    expect(clampRoundScore(-10, 'success')).toBe(0)
    expect(clampRoundScore(12, 'success')).toBe(12)
  })

  it('allows only SPECIAL_PENALTY below zero in danger mode', () => {
    expect(clampRoundScore(SPECIAL_PENALTY, 'danger')).toBe(SPECIAL_PENALTY)
    expect(clampRoundScore(-25, 'danger')).toBe(SPECIAL_PENALTY)
    expect(clampRoundScore(-3, 'danger')).toBe(0)
    expect(clampRoundScore(0, 'danger')).toBe(0)
    expect(clampRoundScore(15, 'danger')).toBe(15)
  })
})

describe('stepNumericRoundScore', () => {
  it('steps normally above zero', () => {
    expect(stepNumericRoundScore(0, 1)).toBe(1)
    expect(stepNumericRoundScore(5, -1)).toBe(4)
    expect(stepNumericRoundScore(0, 10)).toBe(10)
  })

  it('jumps to SPECIAL_PENALTY on -10 from zero and clamps other negatives', () => {
    expect(stepNumericRoundScore(0, SPECIAL_PENALTY)).toBe(SPECIAL_PENALTY)
    expect(stepNumericRoundScore(0, -1)).toBe(0)
    expect(stepNumericRoundScore(5, SPECIAL_PENALTY)).toBe(SPECIAL_PENALTY)
  })
})

describe('stepBerenjenaScore', () => {
  it('jumps to 5 on first increment, then steps by 1', () => {
    expect(stepBerenjenaScore(0, 'inc')).toBe(BERENJENA_STEP)
    expect(stepBerenjenaScore(5, 'inc')).toBe(6)
    expect(stepBerenjenaScore(6, 'inc')).toBe(7)
  })

  it('drops to 0 when decrementing from <= 5 (regression test)', () => {
    expect(stepBerenjenaScore(0, 'dec')).toBe(0)
    expect(stepBerenjenaScore(5, 'dec')).toBe(0)
    expect(stepBerenjenaScore(3, 'dec')).toBe(0)
    expect(stepBerenjenaScore(6, 'dec')).toBe(5)
    expect(stepBerenjenaScore(8, 'dec')).toBe(7)
  })
})
