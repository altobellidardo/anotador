import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { GAME_CONFIG } from '@/common/constants'
import type { TrucoScores, TrucoTeam } from '@/common/types'
import { recordHistory, redoHistory, undoHistory } from '@/lib/history'

const INITIAL_SCORES: TrucoScores = { nosotros: 0, ellos: 0 }
const STORE_VERSION = 1

type State = {
  scores: TrucoScores
  history: TrucoScores[]
  future: TrucoScores[]
}

type Action = {
  changeScore: (team: TrucoTeam, amount: number) => void
  resetGame: () => void
  undo: () => void
  redo: () => void
}

export const useTruco = create<State & Action>()(
  persist(
    (set) => ({
      scores: INITIAL_SCORES,
      history: [],
      future: [],

      changeScore: (team, amount) =>
        set((state) => ({
          ...recordHistory(state, state.scores),
          scores: {
            ...state.scores,
            [team]: Math.max(0, Math.min(GAME_CONFIG.TRUCO.MAX_SCORE, state.scores[team] + amount))
          }
        })),

      resetGame: () =>
        set((state) => ({
          ...recordHistory(state, state.scores),
          scores: INITIAL_SCORES
        })),

      undo: () =>
        set((state) => {
          const result = undoHistory(state, state.scores)
          if (!result) return {}

          return {
            scores: result.snapshot,
            history: result.history,
            future: result.future
          }
        }),

      redo: () =>
        set((state) => {
          const result = redoHistory(state, state.scores)
          if (!result) return {}

          return {
            scores: result.snapshot,
            history: result.history,
            future: result.future
          }
        })
    }),
    {
      name: 'truco-store',
      version: STORE_VERSION,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({ scores: state.scores }),
      migrate: (persisted) => {
        const data = persisted as { scores?: Partial<TrucoScores> } | undefined
        return {
          scores: {
            nosotros: typeof data?.scores?.nosotros === 'number' ? data.scores.nosotros : 0,
            ellos: typeof data?.scores?.ellos === 'number' ? data.scores.ellos : 0
          }
        }
      }
    }
  )
)
