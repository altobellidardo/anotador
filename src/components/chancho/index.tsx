'use client'

import { randomUUID } from '@/lib/uuid'
import { useChancho } from '@/stores/chancho'
import { useStoreHydration } from '@/hooks/use-store-hydration'
import { ChanchoScore } from './scores'
import { Template } from '../template'

function Chancho () {
  const hydrated = useStoreHydration(useChancho)
  const { players, addPlayer, resetGame } = useChancho()

  const newPlayer = (name: string) => {
    const trimmed = name.trim()
    if (!trimmed) return

    addPlayer({
      id: randomUUID(),
      name: trimmed.charAt(0).toUpperCase() + trimmed.slice(1),
      score: 0,
    })
  }

  return (
    <Template
      hydrated={hydrated}
      playersCount={players.length}
      onAddPlayer={newPlayer}
      onReset={resetGame}
    >
      <ChanchoScore />
    </Template>
  )
}

export default Chancho
