'use client'

import { AddPlayers } from './add-players'
import { PlayersHeader } from './players-header'

interface TemplateProps {
  children: React.ReactNode
  playersCount: number
  roundCount?: number
  hydrated: boolean
  onAddPlayer: (name: string) => void
  onReset: () => void
  onNewGame?: () => void
  onUndo?: () => void
  onRedo?: () => void
  canUndo?: boolean
  canRedo?: boolean
}

export function Template({
  children,
  playersCount,
  roundCount,
  hydrated,
  onAddPlayer,
  onReset,
  onNewGame,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
}: TemplateProps) {
  return (
    <div className='mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-8'>
      <PlayersHeader
        playersCount={playersCount}
        roundCount={roundCount}
        onReset={onReset}
        onNewGame={onNewGame}
        onUndo={onUndo}
        onRedo={onRedo}
        canUndo={canUndo}
        canRedo={canRedo}
      />
      <AddPlayers addPlayer={onAddPlayer} />

      {!hydrated ? (
        <div className='flex-1' />
      ) : playersCount > 0 ? (
        children
      ) : (
        <div className='flex flex-1 flex-col items-center justify-center gap-2 py-16 text-center'>
          <p className='text-lg font-medium text-muted-foreground'>Sin jugadores aún</p>
          <p className='text-sm text-muted-foreground/70'>Agrega jugadores arriba.</p>
        </div>
      )}
    </div>
  )
}
