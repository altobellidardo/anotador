import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { GAME_CONFIG } from '@/common/constants'
import type { ChanPlayer } from '@/common/types'

/** Snapshots kept for undo/redo. Session only: never persisted. */
const HISTORY_LIMIT = 50

type State = {
  players: ChanPlayer[]
  history: ChanPlayer[][]
  future: ChanPlayer[][]
}

type Action = {
  addPlayer: (player: ChanPlayer) => void
  removePlayer: (id: string) => void
  resetGame: () => void
  newGame: () => void
  incScore: (id: string) => void
  decScore: (id: string) => void
  undo: () => void
  redo: () => void
}

export const useChancho = create<State & Action>()(
  persist(
    (set) => {
      const record = (state: State): Pick<State, 'history' | 'future'> => ({
        history: [...state.history.slice(-(HISTORY_LIMIT - 1)), state.players],
        future: [],
      })

      return {
        players: [],
        history: [],
        future: [],

        addPlayer: (player) =>
          set((state) => ({
            ...record(state),
            players: [...state.players, player],
          })),

        removePlayer: (id) =>
          set((state) => ({
            ...record(state),
            players: state.players.filter((p) => p.id !== id),
          })),

        resetGame: () =>
          set((state) => ({
            ...record(state),
            players: [],
          })),

        newGame: () =>
          set((state) => ({
            ...record(state),
            players: state.players.map((p) => ({ ...p, score: 0 })),
          })),

        incScore: (id) =>
          set((state) => ({
            ...record(state),
            players: state.players.map((p) =>
              p.id === id
                ? { ...p, score: Math.min(p.score + 1, GAME_CONFIG.CHANCHO.MAX_SCORE) }
                : p
            ),
          })),

        decScore: (id) =>
          set((state) => ({
            ...record(state),
            players: state.players.map((p) =>
              p.id === id ? { ...p, score: Math.max(p.score - 1, 0) } : p
            ),
          })),

        undo: () =>
          set((state) => {
            const previous = state.history[state.history.length - 1]
            if (!previous) return {}

            return {
              players: previous,
              history: state.history.slice(0, -1),
              future: [state.players, ...state.future].slice(0, HISTORY_LIMIT),
            }
          }),

        redo: () =>
          set((state) => {
            const [next, ...rest] = state.future
            if (!next) return {}

            return {
              players: next,
              future: rest,
              history: [...state.history.slice(-(HISTORY_LIMIT - 1)), state.players],
            }
          }),
      }
    },
    {
      name: 'chancho-store',
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({ players: state.players }),
    }
  )
)
