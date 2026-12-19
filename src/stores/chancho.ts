import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { GAME_CONFIG } from '@/common/constants'
import type { ChanPlayer } from '@/common/types'
import { recordHistory, redoHistory, undoHistory } from '@/lib/history'

const STORE_VERSION = 1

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
    (set) => ({
      players: [],
      history: [],
      future: [],

      addPlayer: (player) =>
        set((state) => ({
          ...recordHistory(state, state.players),
          players: [...state.players, player]
        })),

      removePlayer: (id) =>
        set((state) => ({
          ...recordHistory(state, state.players),
          players: state.players.filter((p) => p.id !== id)
        })),

      resetGame: () =>
        set((state) => ({
          ...recordHistory(state, state.players),
          players: []
        })),

      newGame: () =>
        set((state) => ({
          ...recordHistory(state, state.players),
          players: state.players.map((p) => ({ ...p, score: 0 }))
        })),

      incScore: (id) =>
        set((state) => ({
          ...recordHistory(state, state.players),
          players: state.players.map((p) =>
            p.id === id ? { ...p, score: Math.min(p.score + 1, GAME_CONFIG.CHANCHO.MAX_SCORE) } : p
          )
        })),

      decScore: (id) =>
        set((state) => ({
          ...recordHistory(state, state.players),
          players: state.players.map((p) =>
            p.id === id ? { ...p, score: Math.max(p.score - 1, 0) } : p
          )
        })),

      undo: () =>
        set((state) => {
          const result = undoHistory(state, state.players)
          if (!result) return {}

          return {
            players: result.snapshot,
            history: result.history,
            future: result.future
          }
        }),

      redo: () =>
        set((state) => {
          const result = redoHistory(state, state.players)
          if (!result) return {}

          return {
            players: result.snapshot,
            history: result.history,
            future: result.future
          }
        })
    }),
    {
      name: 'chancho-store',
      version: STORE_VERSION,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({ players: state.players }),
      migrate: (persisted) => {
        const data = persisted as { players?: ChanPlayer[] } | undefined
        return {
          players: Array.isArray(data?.players) ? data.players : []
        }
      }
    }
  )
)
