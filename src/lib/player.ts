import { randomUUID } from './uuid'

export function normalizePlayerName(raw: string): string | null {
  const trimmed = raw.trim()
  if (!trimmed) return null
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1)
}

export function createBasePlayer(rawName: string): { id: string; name: string } | null {
  const name = normalizePlayerName(rawName)
  if (!name) return null
  return { id: randomUUID(), name }
}
