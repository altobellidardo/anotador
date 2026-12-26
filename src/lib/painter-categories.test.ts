import { describe, expect, it } from 'bun:test'
import { pickNextCategory } from './painter-categories'

describe('pickNextCategory', () => {
  const pool = ['Animales', 'Comidas', 'Deportes']

  it('picks from remaining categories without repeating', () => {
    const first = pickNextCategory([], pool, () => 0)
    expect(first).toEqual({ category: 'Animales', used: ['Animales'] })

    const second = pickNextCategory(first.used, pool, () => 0)
    expect(second).toEqual({ category: 'Comidas', used: ['Animales', 'Comidas'] })

    const third = pickNextCategory(second.used, pool, () => 0)
    expect(third).toEqual({ category: 'Deportes', used: ['Animales', 'Comidas', 'Deportes'] })
  })

  it('resets the cycle cleanly once all categories have been used', () => {
    const next = pickNextCategory(pool, pool, () => 0.5)
    expect(next).toEqual({ category: 'Comidas', used: ['Comidas'] })
  })
})
