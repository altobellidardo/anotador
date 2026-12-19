import { describe, expect, it } from 'bun:test'
import { HISTORY_LIMIT, recordHistory, redoHistory, undoHistory } from './history'

describe('history helpers', () => {
  it('records snapshots, clears future, and respects HISTORY_LIMIT', () => {
    let state = { history: [] as number[], future: [99] }
    for (let i = 0; i < HISTORY_LIMIT + 5; i++) {
      state = recordHistory(state, i)
    }
    expect(state.future).toEqual([])
    expect(state.history.length).toBe(HISTORY_LIMIT)
    expect(state.history[0]).toBe(5)
    expect(state.history[state.history.length - 1]).toBe(HISTORY_LIMIT + 4)
  })

  it('undoes and redoes cleanly', () => {
    const afterRecord = recordHistory({ history: [], future: [] }, 1)
    const undone = undoHistory(afterRecord, 2)
    expect(undone).not.toBeNull()
    expect(undone?.snapshot).toBe(1)
    expect(undone?.history).toEqual([])
    expect(undone?.future).toEqual([2])

    const redone = redoHistory(undone!, 1)
    expect(redone).not.toBeNull()
    expect(redone?.snapshot).toBe(2)
    expect(redone?.history).toEqual([1])
    expect(redone?.future).toEqual([])
  })

  it('returns null when nothing to undo or redo', () => {
    expect(undoHistory({ history: [], future: [] }, 1)).toBeNull()
    expect(redoHistory({ history: [], future: [] }, 1)).toBeNull()
  })
})
