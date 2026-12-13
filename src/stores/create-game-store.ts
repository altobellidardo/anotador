import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { RoundPlayer } from '@/common/types'

/** Snapshots kept for undo/redo. Session only: never persisted. */
const HISTORY_LIMIT = 50

type Snapshot = {
  players: RoundPlayer[]
  roundInputs: Record<string, number>
}

export type RoundGame = {
  players: RoundPlayer[]
  roundInputs: Record<string, number>
  history: Snapshot[]
  future: Snapshot[]
  addPlayer: (player: RoundPlayer) => void
  removePlayer: (id: string) => void
  resetGame: () => void
  newGame: () => void
  removeLastRound: () => void
  addRound: () => void
  setRoundScore: (playerId: string, roundIndex: number, value: number) => void
  resetInputs: () => void
  setRoundInput: (input: Record<string, number>) => void
  undo: () => void
  redo: () => void
}

const snapshotOf = (state: RoundGame): Snapshot => ({
  players: state.players,
  roundInputs: state.roundInputs,
})

const zeroInputs = (players: RoundPlayer[]) =>
  players.reduce<Record<string, number>>((acc, player) => ({ ...acc, [player.id]: 0 }), {})

/**
 * Berenjena, Pedro and Chinchon share the same round based scoring model, so
 * they also share the store implementation. Hydration is deferred to the
 * client (see `useStoreHydration`) to keep the server HTML and the first
 * client render identical.
 *
 * Every meaningful action records the previous snapshot before mutating, so
 * undo/redo covers adding and removing players, rounds, corrections and
 * resets. Typing a round input is not recorded: each keystroke would become
 * its own undo step.
 */
export function createRoundGameStore(name: string) {
  return create<RoundGame>()(
    persist(
      (set) => {
        const record = (state: RoundGame): Pick<RoundGame, 'history' | 'future'> => ({
          history: [...state.history.slice(-(HISTORY_LIMIT - 1)), snapshotOf(state)],
          future: [],
        })

        return {
          players: [],
          roundInputs: {},
          history: [],
          future: [],

          addPlayer: (player) =>
            set((state) => ({
              ...record(state),
              players: [...state.players, player],
              roundInputs: { ...state.roundInputs, [player.id]: 0 },
            })),

          removePlayer: (id) =>
            set((state) => ({
              ...record(state),
              players: state.players.filter((p) => p.id !== id),
              roundInputs: Object.fromEntries(
                Object.entries(state.roundInputs).filter(([key]) => key !== id)
              ),
            })),

          resetGame: () =>
            set((state) => ({
              ...record(state),
              players: [],
              roundInputs: {},
            })),

          newGame: () =>
            set((state) => ({
              ...record(state),
              players: state.players.map((player) => ({ ...player, scores: [] })),
              roundInputs: zeroInputs(state.players),
            })),

          removeLastRound: () =>
            set((state) => ({
              ...record(state),
              players: state.players.map((player) => ({
                ...player,
                scores: player.scores.slice(0, -1),
              })),
            })),

          addRound: () =>
            set((state) => ({
              ...record(state),
              players: state.players.map((player) => ({
                ...player,
                scores: [...player.scores, state.roundInputs[player.id] || 0],
              })),
              roundInputs: zeroInputs(state.players),
            })),

          setRoundScore: (playerId, roundIndex, value) =>
            set((state) => ({
              ...record(state),
              players: state.players.map((player) =>
                player.id === playerId
                  ? {
                      ...player,
                      scores: player.scores.map((score, index) =>
                        index === roundIndex ? value : score
                      ),
                    }
                  : player
              ),
            })),

          resetInputs: () =>
            set((state) => ({
              roundInputs: zeroInputs(state.players),
            })),

          setRoundInput: (input) =>
            set((state) => ({
              roundInputs: {
                ...state.roundInputs,
                ...input,
              },
            })),

          undo: () =>
            set((state) => {
              const previous = state.history[state.history.length - 1]
              if (!previous) return {}

              return {
                ...previous,
                history: state.history.slice(0, -1),
                future: [snapshotOf(state), ...state.future].slice(0, HISTORY_LIMIT),
              }
            }),

          redo: () =>
            set((state) => {
              const [next, ...rest] = state.future
              if (!next) return {}

              return {
                ...next,
                future: rest,
                history: [...state.history.slice(-(HISTORY_LIMIT - 1)), snapshotOf(state)],
              }
            }),
        }
      },
      {
        name,
        storage: createJSONStorage(() => localStorage),
        skipHydration: true,
        partialize: (state) => ({ players: state.players, roundInputs: state.roundInputs }),
      }
    )
  )
}

export type RoundGameStore = ReturnType<typeof createRoundGameStore>
