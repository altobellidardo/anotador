'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { GAME_CONFIG } from '@/common/constants'
import { ConfirmDrawer } from '@/components/confirm-drawer'
import { useStoreHydration } from '@/hooks/use-store-hydration'
import { useTruco } from '@/stores/truco'
import type { TrucoTeam } from '@/common/types'
import { RotateCcw, Plus, Minus, Undo2, Redo2 } from 'lucide-react'
import { Matchbox } from './matchbox'

function vibrate(ms: number) {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    navigator.vibrate(ms)
  }
}

function Matchboxes({ amount }: { amount: number }) {
  const boxes = []

  for (let i = 0; i < GAME_CONFIG.TRUCO.TOTAL_BOXES; i++) {
    const pointsLeft = Math.max(0, amount - i * GAME_CONFIG.TRUCO.POINTS_PER_BOX)
    const pointsInBox = Math.min(GAME_CONFIG.TRUCO.POINTS_PER_BOX, pointsLeft)
    const boxPos = GAME_CONFIG.TRUCO.BOX_ORDER[i]

    boxes[boxPos] = <Matchbox key={boxPos} amount={pointsInBox} />
  }

  return <>{boxes}</>
}

function TeamName({
  team,
  name,
  disabled,
  onSave
}: {
  team: TrucoTeam
  name: string
  disabled: boolean
  onSave: (team: TrucoTeam, value: string) => void
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(name)

  const startEdit = () => {
    if (disabled) return
    setDraft(name)
    setEditing(true)
  }

  const commit = () => {
    onSave(team, draft)
    setEditing(false)
  }

  if (editing) {
    return (
      <input
        type='text'
        value={draft}
        maxLength={18}
        autoFocus
        aria-label={`Editar nombre de ${name}`}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit()
          if (e.key === 'Escape') setEditing(false)
        }}
        className='mb-4 w-full max-w-[160px] rounded-lg border border-border bg-muted/40 px-2 py-0.5 text-center text-sm sm:text-base font-bold text-primary tracking-widest uppercase outline-none focus-visible:ring-2 focus-visible:ring-primary/40'
      />
    )
  }

  return (
    <button
      type='button'
      onClick={startEdit}
      disabled={disabled}
      title='Tocá para editar el nombre'
      aria-label={`Nombre de equipo: ${name}. Tocá para editar.`}
      className='mb-4 rounded-lg px-2 py-0.5 text-sm sm:text-base font-bold text-primary/70 hover:text-primary hover:bg-primary/5 tracking-widest uppercase transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40'
    >
      {name}
    </button>
  )
}

function TrucoScoreboard() {
  const hydrated = useStoreHydration(useTruco)
  const scores = useTruco((state) => state.scores)
  const names = useTruco((state) => state.names)
  const changeScore = useTruco((state) => state.changeScore)
  const setTeamName = useTruco((state) => state.setTeamName)
  const resetGame = useTruco((state) => state.resetGame)
  const undo = useTruco((state) => state.undo)
  const redo = useTruco((state) => state.redo)
  const canUndo = useTruco((state) => state.history.length > 0)
  const canRedo = useTruco((state) => state.future.length > 0)

  const handleScore = (team: TrucoTeam, delta: number) => {
    vibrate(delta > 0 ? 15 : 10)
    changeScore(team, delta)
  }

  return (
    <section className='h-full flex flex-col items-center justify-center p-4 lg:p-8'>
      <div className='rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden bg-background ring-1 ring-border/50 relative'>
        <div className='absolute inset-0 bg-linear-to-br from-primary/5 to-transparent pointer-events-none' />

        <div className='grid grid-cols-2 divide-x divide-border/50 relative z-10'>
          {(['nosotros', 'ellos'] as TrucoTeam[]).map((team) => (
            <div key={team} className='flex flex-col items-center px-4 py-8 sm:px-8'>
              <TeamName
                team={team}
                name={names[team]}
                disabled={!hydrated}
                onSave={setTeamName}
              />

              <div className='text-6xl sm:text-7xl font-black text-primary mb-8 drop-shadow-sm tabular-nums transition-all'>
                {scores[team]}
              </div>

              <div className='grid grid-cols-2 gap-4 sm:gap-6 min-h-45 mb-10 w-full justify-items-center'>
                <Matchboxes amount={scores[team]} />
              </div>

              <div className='flex space-x-4 mt-auto w-full max-w-[160px]'>
                <Button
                  onClick={() => handleScore(team, -1)}
                  className='flex-1 h-16 rounded-2xl bg-destructive/10 hover:bg-destructive/20 active:bg-destructive/30 text-destructive disabled:opacity-30 disabled:hover:bg-destructive/10 transition-all active:scale-95 touch-manipulation focus-visible:ring-2 focus-visible:ring-destructive/50'
                  disabled={!hydrated || scores[team] === 0}
                  aria-label={`Restar punto a ${names[team]}`}
                >
                  <Minus className='size-6' />
                </Button>
                <Button
                  onClick={() => handleScore(team, 1)}
                  className='flex-1 h-16 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 active:bg-emerald-500/30 text-emerald-600 dark:text-emerald-400 disabled:opacity-30 disabled:hover:bg-emerald-500/10 transition-all active:scale-95 touch-manipulation focus-visible:ring-2 focus-visible:ring-emerald-500/50 shadow-xs'
                  disabled={!hydrated || scores[team] === GAME_CONFIG.TRUCO.MAX_SCORE}
                  aria-label={`Sumar punto a ${names[team]}`}
                >
                  <Plus className='size-6' />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className='mt-8 flex w-full max-w-2xl flex-wrap items-center justify-center gap-3 relative z-10'>
        <Button
          variant='outline'
          size='icon'
          onClick={undo}
          disabled={!hydrated || !canUndo}
          aria-label='Deshacer'
          className='bg-background/50 backdrop-blur-sm rounded-full shadow-sm hover:shadow active:scale-95 transition-all text-muted-foreground hover:text-foreground touch-manipulation focus-visible:ring-2 disabled:opacity-50'
        >
          <Undo2 className='size-4' />
        </Button>
        <Button
          variant='outline'
          size='icon'
          onClick={redo}
          disabled={!hydrated || !canRedo}
          aria-label='Rehacer'
          className='bg-background/50 backdrop-blur-sm rounded-full shadow-sm hover:shadow active:scale-95 transition-all text-muted-foreground hover:text-foreground touch-manipulation focus-visible:ring-2 disabled:opacity-50'
        >
          <Redo2 className='size-4' />
        </Button>
        <ConfirmDrawer
          title='¿Estás seguro de reiniciar el juego?'
          description='Podés volver atrás con Deshacer.'
          confirmFn={resetGame}
        >
          <Button
            variant='outline'
            size='lg'
            disabled={!hydrated || (scores.nosotros === 0 && scores.ellos === 0)}
            className='bg-background/50 backdrop-blur-sm rounded-full shadow-sm hover:shadow active:scale-95 transition-all text-muted-foreground hover:text-foreground touch-manipulation focus-visible:ring-2 disabled:opacity-50 px-8'
          >
            <RotateCcw className='size-4 mr-2' />
            Reiniciar tablero
          </Button>
        </ConfirmDrawer>
      </div>
    </section>
  )
}

export default TrucoScoreboard
