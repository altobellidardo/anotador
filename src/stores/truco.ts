import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { GAME_CONFIG } from '@/common/constants'
import type { TrucoScores, TrucoTeam } from '@/common/types'

const INITIAL_SCORES: TrucoScores = { nosotros: 0, ellos: 0 }

type State = {
  scores: TrucoScores
}

type Action = {
  changeScore: (team: TrucoTeam, amount: number) => void
  resetGame: () => void
}

export const useTruco = create<State & Action>()(
  persist(
    (set) => ({
      scores: INITIAL_SCORES,

      changeScore: (team, amount) =>
        set((state) => ({
          scores: {
            ...state.scores,
            [team]: Math.max(0, Math.min(GAME_CONFIG.TRUCO.MAX_SCORE, state.scores[team] + amount)),
          },
        })),

      resetGame: () => set({ scores: INITIAL_SCORES }),
    }),
    {
      name: 'truco-store',
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
)
