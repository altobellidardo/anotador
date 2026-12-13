'use client'

import { randomUUID } from '@/lib/uuid'
import { useChancho } from '@/stores/chancho'
import { useStoreHydration } from '@/hooks/use-store-hydration'
import { ChanchoScore } from './scores'
import { Template } from '../template'

function Chancho() {
  const hydrated = useStoreHydration(useChancho)
  const playersCount = useChancho((state) => state.players.length)
  const addPlayer = useChancho((state) => state.addPlayer)
  const resetGame = useChancho((state) => state.resetGame)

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
      playersCount={playersCount}
      onAddPlayer={newPlayer}
      onReset={resetGame}
    >
      <ChanchoScore />
    </Template>
  )
}

export default Chancho
