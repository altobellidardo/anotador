import { describe, expect, it } from 'bun:test'
import { createBasePlayer, normalizePlayerName } from './player'

describe('player helpers', () => {
  it('trims and capitalizes player names', () => {
    expect(normalizePlayerName('  juan  ')).toBe('Juan')
    expect(normalizePlayerName('   ')).toBeNull()
    expect(normalizePlayerName('')).toBeNull()
  })

  it('creates a base player with id and normalized name', () => {
    const player = createBasePlayer(' lucia ')
    expect(player).not.toBeNull()
    expect(player?.name).toBe('Lucia')
    expect(typeof player?.id).toBe('string')
    expect(player!.id.length).toBeGreaterThan(0)
  })
})
