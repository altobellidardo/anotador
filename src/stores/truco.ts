import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { GAME_CONFIG } from '@/common/constants'
import type { TrucoScores, TrucoTeam } from '@/common/types'
import { recordHistory, redoHistory, undoHistory } from '@/lib/history'

const INITIAL_SCORES: TrucoScores = { nosotros: 0, ellos: 0 }
const INITIAL_NAMES: Record<TrucoTeam, string> = { nosotros: 'Nosotros', ellos: 'Ellos' }
const STORE_VERSION = 2

type State = {
  scores: TrucoScores
  names: Record<TrucoTeam, string>
  history: TrucoScores[]
  future: TrucoScores[]
}

type Action = {
  changeScore: (team: TrucoTeam, amount: number) => void
  setTeamName: (team: TrucoTeam, name: string) => void
  resetGame: () => void
  undo: () => void
  redo: () => void
}

export const useTruco = create<State & Action>()(
  persist(
    (set) => ({
      scores: INITIAL_SCORES,
      names: INITIAL_NAMES,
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

      setTeamName: (team, name) =>
        set((state) => {
          const trimmed = name.trim()
          return {
            names: {
              ...state.names,
              [team]: trimmed || INITIAL_NAMES[team]
            }
          }
        }),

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
      partialize: (state) => ({ scores: state.scores, names: state.names }),
      migrate: (persisted) => {
        const data = persisted as
          | { scores?: Partial<TrucoScores>; names?: Partial<Record<TrucoTeam, string>> }
          | undefined
        return {
          scores: {
            nosotros: typeof data?.scores?.nosotros === 'number' ? data.scores.nosotros : 0,
            ellos: typeof data?.scores?.ellos === 'number' ? data.scores.ellos : 0
          },
          names: {
            nosotros:
              typeof data?.names?.nosotros === 'string' && data.names.nosotros.trim()
                ? data.names.nosotros.trim()
                : INITIAL_NAMES.nosotros,
            ellos:
              typeof data?.names?.ellos === 'string' && data.names.ellos.trim()
                ? data.names.ellos.trim()
                : INITIAL_NAMES.ellos
          }
        }
      }
    }
  )
)
