import { describe, expect, it } from 'bun:test'
import { rankByScore } from './ranking'

describe('rankByScore', () => {
  const players = [
    { id: '1', name: 'Ana', score: 10 },
    { id: '2', name: 'Beto', score: 20 },
    { id: '3', name: 'Cami', score: 20 },
    { id: '4', name: 'Dani', score: 5 }
  ]

  it('ranks highest first with competition ranking (1, 1, 3, 4)', () => {
    const ranked = rankByScore(players, (p) => p.score, 'highest')
    expect(ranked.map((r) => [r.item.name, r.position])).toEqual([
      ['Beto', 1],
      ['Cami', 1],
      ['Ana', 3],
      ['Dani', 4]
    ])
  })

  it('ranks lowest first without mutating input array', () => {
    const snapshot = [...players]
    const ranked = rankByScore(players, (p) => p.score, 'lowest')
    expect(ranked.map((r) => [r.item.name, r.position])).toEqual([
      ['Dani', 1],
      ['Ana', 2],
      ['Beto', 3],
      ['Cami', 3]
    ])
    expect(players).toEqual(snapshot)
  })
})
