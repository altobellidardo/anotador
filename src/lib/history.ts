/** Snapshots kept for undo/redo. Session only: never persisted. */
export const HISTORY_LIMIT = 50

export interface HistoryState<T> {
  history: T[]
  future: T[]
}

export function recordHistory<T>(state: HistoryState<T>, snapshot: T): HistoryState<T> {
  return {
    history: [...state.history.slice(-(HISTORY_LIMIT - 1)), snapshot],
    future: []
  }
}

export function undoHistory<T>(
  state: HistoryState<T>,
  current: T
): ({ snapshot: T } & HistoryState<T>) | null {
  const previous = state.history[state.history.length - 1]
  if (previous === undefined) return null

  return {
    snapshot: previous,
    history: state.history.slice(0, -1),
    future: [current, ...state.future].slice(0, HISTORY_LIMIT)
  }
}

export function redoHistory<T>(
  state: HistoryState<T>,
  current: T
): ({ snapshot: T } & HistoryState<T>) | null {
  const [next, ...rest] = state.future
  if (next === undefined) return null

  return {
    snapshot: next,
    history: [...state.history.slice(-(HISTORY_LIMIT - 1)), current],
    future: rest
  }
}
