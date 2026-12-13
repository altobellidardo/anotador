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

export function RoundGameScreen ({ useStore, children }: Props) {
  const hydrated = useStoreHydration(useStore)
  const { players, addPlayer, resetGame } = useStore()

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
      playersCount={players.length}
      roundCount={players[0]?.scores.length ?? 0}
      onAddPlayer={newPlayer}
      onReset={resetGame}
    >
      {children}
    </Template>
  )
}
