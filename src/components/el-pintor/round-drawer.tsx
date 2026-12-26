'use client'

import { useMemo, useState } from 'react'
import { Check, Palette, Plus, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ConfirmDrawer } from '@/components/confirm-drawer'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from '@/components/ui/drawer'
import { cn } from '@/lib/utils'
import { calculatePainterRoundScores } from '@/lib/scoring'
import { useElPintor } from '@/stores/el-pintor'

function formatDelta(score: number): string {
  if (score > 0) return `+${score}`
  return String(score)
}

function deltaTone(score: number): string {
  if (score > 0) return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
  if (score < 0) return 'bg-rose-500/15 text-rose-700 dark:text-rose-400'
  return 'bg-amber-500/15 text-amber-700 dark:text-amber-400'
}

export function ElPintorRoundDrawer() {
  const players = useElPintor((state) => state.players)
  const roundCount = useElPintor((state) => state.players[0]?.scores.length ?? 0)
  const setRoundInput = useElPintor((state) => state.setRoundInput)
  const addRound = useElPintor((state) => state.addRound)
  const removeLastRound = useElPintor((state) => state.removeLastRound)
  const resetInputs = useElPintor((state) => state.resetInputs)

  const [open, setOpen] = useState(false)
  const [painterId, setPainterId] = useState<string>('')
  const [guessedIds, setGuessedIds] = useState<Set<string>>(() => new Set())

  const canPlay = players.length >= 2

  const activePainterId = players.some((player) => player.id === painterId)
    ? painterId
    : (players[roundCount % players.length]?.id ?? '')

  const guessers = useMemo(
    () => players.filter((player) => player.id !== activePainterId),
    [players, activePainterId]
  )

  const previewScores = useMemo(
    () =>
      calculatePainterRoundScores(
        players.map((player) => player.id),
        activePainterId,
        guessedIds
      ),
    [players, activePainterId, guessedIds]
  )

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (nextOpen && players.length > 0) {
      setPainterId(players[roundCount % players.length].id)
      setGuessedIds(new Set())
    }
  }

  const handleSelectPainter = (id: string) => {
    setPainterId(id)
    setGuessedIds((prev) => {
      if (!prev.has(id)) return prev
      const next = new Set(prev)
      next.delete(id)
      return next
    })
  }

  const toggleGuesser = (id: string) => {
    setGuessedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const markAll = () => {
    setGuessedIds(new Set(guessers.map((player) => player.id)))
  }

  const markNone = () => {
    setGuessedIds(new Set())
  }

  const confirm = () => {
    if (!canPlay || !activePainterId) return
    setRoundInput(previewScores)
    addRound()
    setGuessedIds(new Set())
    setOpen(false)
  }

  const painter = players.find((player) => player.id === activePainterId)
  const painterDelta = previewScores[activePainterId] ?? 0
  const allGuessed = guessers.length > 0 && guessers.every((g) => guessedIds.has(g.id))

  return (
    <div className='flex flex-col items-center gap-2'>
      <div className='flex items-center justify-center gap-3'>
        <Drawer open={open} onOpenChange={handleOpenChange} onClose={resetInputs}>
          <DrawerTrigger asChild>
            <Button disabled={!canPlay} className='gap-2 touch-manipulation'>
              <Plus className='size-4' aria-hidden='true' />
              Anotar ronda
            </Button>
          </DrawerTrigger>
          <DrawerContent>
            <div className='mx-auto flex w-full max-w-sm flex-col overflow-y-auto'>
              <DrawerHeader>
                <DrawerTitle>Anotar ronda</DrawerTitle>
                <DrawerDescription>
                  Elegí quién dibujó y tocá a los que adivinaron.
                </DrawerDescription>
              </DrawerHeader>

              <div data-vaul-no-drag className='flex flex-col gap-5 px-4 pb-2'>
                <div className='flex flex-col gap-2'>
                  <div className='flex items-center justify-between gap-2'>
                    <span className='flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
                      <Palette className='size-3.5' aria-hidden='true' />
                      ¿Quién dibujó?
                    </span>
                    {painter && (
                      <span
                        className={cn(
                          'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold tabular-nums',
                          deltaTone(painterDelta)
                        )}
                      >
                        {painter.name}: {formatDelta(painterDelta)}
                      </span>
                    )}
                  </div>
                  <div className='flex flex-wrap gap-2'>
                    {players.map((player) => {
                      const selected = player.id === activePainterId
                      return (
                        <button
                          key={player.id}
                          type='button'
                          onClick={() => handleSelectPainter(player.id)}
                          aria-pressed={selected}
                          className={cn(
                            'rounded-full border px-3 py-1.5 text-sm font-medium transition-colors touch-manipulation',
                            selected
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-card text-foreground hover:border-foreground/30'
                          )}
                        >
                          {player.name}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className='flex flex-col gap-2'>
                  <div className='flex items-center justify-between gap-2'>
                    <span className='text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
                      ¿Quiénes adivinaron?
                    </span>
                    <div className='flex items-center gap-2'>
                      <button
                        type='button'
                        onClick={allGuessed ? markNone : markAll}
                        className='text-xs font-medium text-muted-foreground underline underline-offset-2 hover:text-foreground touch-manipulation'
                      >
                        {allGuessed ? 'Ninguno' : 'Todos'}
                      </button>
                    </div>
                  </div>
                  <div className='flex flex-col gap-2'>
                    {guessers.map((player) => {
                      const guessed = guessedIds.has(player.id)
                      const delta = previewScores[player.id] ?? 0
                      return (
                        <button
                          key={player.id}
                          type='button'
                          onClick={() => toggleGuesser(player.id)}
                          aria-pressed={guessed}
                          className={cn(
                            'flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors touch-manipulation',
                            guessed
                              ? 'border-emerald-500/40 bg-emerald-500/10'
                              : 'border-border bg-card hover:border-foreground/25'
                          )}
                        >
                          <span className='flex min-w-0 items-center gap-2.5'>
                            <span
                              className={cn(
                                'flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors',
                                guessed
                                  ? 'border-emerald-500 bg-emerald-500 text-background'
                                  : 'border-muted-foreground/40'
                              )}
                            >
                              {guessed && <Check className='size-3.5 stroke-[3]' />}
                            </span>
                            <span className='truncate text-sm font-medium text-foreground'>
                              {player.name}
                            </span>
                          </span>
                          <span
                            className={cn(
                              'inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-bold tabular-nums',
                              deltaTone(delta)
                            )}
                          >
                            {formatDelta(delta)}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              <DrawerFooter>
                <Button onClick={confirm}>Confirmar</Button>
                <DrawerClose asChild>
                  <Button variant='outline'>Cancelar</Button>
                </DrawerClose>
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>

        {roundCount > 0 && (
          <ConfirmDrawer
            title='¿Deshacer última ronda?'
            description='Esta acción no se puede deshacer.'
            confirmFn={removeLastRound}
          >
            <Button variant='outline' className='gap-2 touch-manipulation'>
              <RotateCcw className='size-4' aria-hidden='true' />
              Deshacer última
            </Button>
          </ConfirmDrawer>
        )}
      </div>

      {!canPlay && (
        <p className='text-xs text-muted-foreground'>
          Agregá al menos 2 jugadores para anotar una ronda.
        </p>
      )}
    </div>
  )
}
