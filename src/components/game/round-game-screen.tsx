'use client'

import type { ReactNode } from 'react'
import { randomUUID } from '@/lib/uuid'
import { useStoreHydration } from '@/hooks/use-store-hydration'
import type { RoundGameStore } from '@/stores/create-game-store'
import { Template } from '../template'

interface Props {
  useStore: RoundGameStore
  children: ReactNode
}

export function RoundGameScreen({ useStore, children }: Props) {
  const hydrated = useStoreHydration(useStore)
  const playersCount = useStore((state) => state.players.length)
  const roundCount = useStore((state) => state.players[0]?.scores.length ?? 0)
  const addPlayer = useStore((state) => state.addPlayer)
  const resetGame = useStore((state) => state.resetGame)
  const newGame = useStore((state) => state.newGame)
  const undo = useStore((state) => state.undo)
  const redo = useStore((state) => state.redo)
  const canUndo = useStore((state) => state.history.length > 0)
  const canRedo = useStore((state) => state.future.length > 0)

  const newPlayer = (name: string) => {
    const trimmed = name.trim()
    if (!trimmed) return

    addPlayer({
      id: randomUUID(),
      name: trimmed.charAt(0).toUpperCase() + trimmed.slice(1),
      scores: [],
    })
  }

  return (
    <Template
      hydrated={hydrated}
      playersCount={playersCount}
      roundCount={roundCount}
      onAddPlayer={newPlayer}
      onReset={resetGame}
      onNewGame={roundCount > 0 ? newGame : undefined}
      onUndo={undo}
      onRedo={redo}
      canUndo={canUndo}
      canRedo={canRedo}
    >
      {children}
    </Template>
  )
}
