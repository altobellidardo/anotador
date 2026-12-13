import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { RoundPlayer } from '@/common/types'

export type RoundGame = {
  players: RoundPlayer[]
  roundInputs: Record<string, number>
  addPlayer: (player: RoundPlayer) => void
  removePlayer: (id: string) => void
  resetGame: () => void
  removeLastRound: () => void
  addRound: () => void
  resetInputs: () => void
  setRoundInput: (input: Record<string, number>) => void
}

/**
 * Berenjena, Pedro and Chinchon share the same round based scoring model, so
 * they also share the store implementation. Hydration is deferred to the
 * client (see `useStoreHydration`) to keep the server HTML and the first
 * client render identical.
 */
export function createRoundGameStore(name: string) {
  return create<RoundGame>()(
    persist(
      (set) => ({
        players: [],
        roundInputs: {},

        addPlayer: (player) =>
          set((state) => ({
            players: [...state.players, player],
            roundInputs: { ...state.roundInputs, [player.id]: 0 },
          })),

        removePlayer: (id) =>
          set((state) => ({
            players: state.players.filter((p) => p.id !== id),
            roundInputs: Object.fromEntries(
              Object.entries(state.roundInputs).filter(([key]) => key !== id)
            ),
          })),

        resetGame: () =>
          set({
            players: [],
            roundInputs: {},
          }),

        removeLastRound: () =>
          set((state) => ({
            players: state.players.map((player) => ({
              ...player,
              scores: player.scores.slice(0, -1),
            })),
          })),

        addRound: () =>
          set((state) => ({
            players: state.players.map((player) => ({
              ...player,
              scores: [...player.scores, state.roundInputs[player.id] || 0],
            })),
            roundInputs: state.players.reduce<Record<string, number>>(
              (acc, player) => ({ ...acc, [player.id]: 0 }),
              {}
            ),
          })),

        resetInputs: () =>
          set((state) => ({
            roundInputs: state.players.reduce<Record<string, number>>(
              (acc, player) => ({
                ...acc,
                [player.id]: 0,
              }),
              {}
            ),
          })),

        setRoundInput: (input) =>
          set((state) => ({
            roundInputs: {
              ...state.roundInputs,
              ...input,
            },
          })),
      }),
      {
        name,
        storage: createJSONStorage(() => localStorage),
        skipHydration: true,
      }
    )
  )
}

export type RoundGameStore = ReturnType<typeof createRoundGameStore>
