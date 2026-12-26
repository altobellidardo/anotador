'use client'

import { useState } from 'react'
import { Minus, Plus, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
import { useElPintor } from '@/stores/el-pintor'

export function ElPintorRoundDrawer() {
  const players = useElPintor((state) => state.players)
  const roundCount = useElPintor((state) => state.players[0]?.scores.length ?? 0)
  const roundInputs = useElPintor((state) => state.roundInputs)
  const setRoundInput = useElPintor((state) => state.setRoundInput)
  const addRound = useElPintor((state) => state.addRound)
  const removeLastRound = useElPintor((state) => state.removeLastRound)
  const resetInputs = useElPintor((state) => state.resetInputs)

  const [open, setOpen] = useState(false)

  const setScore = (playerId: string, raw: string) => {
    const parsed = Number.parseInt(raw, 10)
    const value = Number.isNaN(parsed) ? 0 : Math.max(-1, parsed)
    setRoundInput({ [playerId]: value })
  }

  const stepScore = (playerId: string, delta: number) => {
    const current = roundInputs[playerId] ?? 0
    setRoundInput({ [playerId]: Math.max(-1, current + delta) })
  }

  const confirm = () => {
    addRound()
    setOpen(false)
  }

  return (
    <div className='flex items-center justify-center gap-3'>
      <Drawer open={open} onOpenChange={setOpen} onClose={resetInputs}>
        <DrawerTrigger asChild>
          <Button className='gap-2 touch-manipulation'>
            <Plus className='size-4' aria-hidden='true' />
            Anotar ronda
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          <div className='mx-auto flex w-full max-w-sm flex-col overflow-y-auto'>
            <DrawerHeader>
              <DrawerTitle>Anotar ronda</DrawerTitle>
              <DrawerDescription>Ingresá el puntaje de cada jugador (mínimo -1).</DrawerDescription>
            </DrawerHeader>

            <div data-vaul-no-drag className='flex flex-col gap-2.5 px-4 pb-2'>
              {players.map((player) => {
                const value = roundInputs[player.id] ?? 0
                return (
                  <div
                    key={player.id}
                    className='flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-3.5 py-2.5'
                  >
                    <span className='min-w-0 flex-1 truncate text-base font-medium text-foreground'>
                      {player.name}
                    </span>
                    <div className='flex shrink-0 items-center gap-2'>
                      <Button
                        type='button'
                        variant='secondary'
                        size='icon'
                        disabled={value <= -1}
                        onClick={() => stepScore(player.id, -1)}
                        aria-label={`Restar 1 a ${player.name}`}
                        className='size-11 rounded-xl touch-manipulation'
                      >
                        <Minus className='size-4' aria-hidden='true' />
                      </Button>
                      <Input
                        type='number'
                        inputMode='numeric'
                        min={-1}
                        value={value === 0 ? '' : value}
                        placeholder='0'
                        onChange={(event) => setScore(player.id, event.target.value)}
                        aria-label={`Puntos de ${player.name}`}
                        className='h-11 w-16 px-1 text-center text-lg font-semibold tabular-nums bg-background [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none'
                      />
                      <Button
                        type='button'
                        variant='secondary'
                        size='icon'
                        onClick={() => stepScore(player.id, 1)}
                        aria-label={`Sumar 1 a ${player.name}`}
                        className='size-11 rounded-xl touch-manipulation'
                      >
                        <Plus className='size-4' aria-hidden='true' />
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>

            <DrawerFooter>
              <Button size='lg' onClick={confirm} className='h-11 touch-manipulation'>
                Confirmar
              </Button>
              <DrawerClose asChild>
                <Button size='lg' variant='outline' className='h-11 touch-manipulation'>
                  Cancelar
                </Button>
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
  )
}
