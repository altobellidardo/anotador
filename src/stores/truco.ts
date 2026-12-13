import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { GAME_CONFIG } from '@/common/constants'
import type { TrucoScores, TrucoTeam } from '@/common/types'

const INITIAL_SCORES: TrucoScores = { nosotros: 0, ellos: 0 }

/** Snapshots kept for undo/redo. Session only: never persisted. */
const HISTORY_LIMIT = 50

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
    (set) => {
      const record = (state: State): Pick<State, 'history' | 'future'> => ({
        history: [...state.history.slice(-(HISTORY_LIMIT - 1)), state.scores],
        future: [],
      })

      return {
        scores: INITIAL_SCORES,
        history: [],
        future: [],

        changeScore: (team, amount) =>
          set((state) => ({
            ...record(state),
            scores: {
              ...state.scores,
              [team]: Math.max(
                0,
                Math.min(GAME_CONFIG.TRUCO.MAX_SCORE, state.scores[team] + amount)
              ),
            },
          })),

        resetGame: () =>
          set((state) => ({
            ...record(state),
            scores: INITIAL_SCORES,
          })),

        undo: () =>
          set((state) => {
            const previous = state.history[state.history.length - 1]
            if (!previous) return {}

            return {
              scores: previous,
              history: state.history.slice(0, -1),
              future: [state.scores, ...state.future].slice(0, HISTORY_LIMIT),
            }
          }),

        redo: () =>
          set((state) => {
            const [next, ...rest] = state.future
            if (!next) return {}

            return {
              scores: next,
              future: rest,
              history: [...state.history.slice(-(HISTORY_LIMIT - 1)), state.scores],
            }
          }),
      }
    },
    {
      name: 'truco-store',
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({ scores: state.scores }),
    }
  )
)
