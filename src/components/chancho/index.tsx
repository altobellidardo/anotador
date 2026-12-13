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
  const newGame = useChancho((state) => state.newGame)
  const undo = useChancho((state) => state.undo)
  const redo = useChancho((state) => state.redo)
  const canUndo = useChancho((state) => state.history.length > 0)
  const canRedo = useChancho((state) => state.future.length > 0)
  const hasProgress = useChancho((state) => state.players.some((player) => player.score > 0))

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
      onNewGame={hasProgress ? newGame : undefined}
      onUndo={undo}
      onRedo={redo}
      canUndo={canUndo}
      canRedo={canRedo}
    >
      <ChanchoScore />
    </Template>
  )
}

export default Chancho
