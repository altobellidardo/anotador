'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { RoundGameStore } from '@/stores/create-game-store'
import { RoundCarousel } from './round-carousel'

/** Special negative score (e.g. the Pedro card) that bypasses the zero floor. */
const SPECIAL_PENALTY = -10

interface Props {
  useStore: RoundGameStore
}

export function NumericRoundCarousel ({ useStore }: Props) {
  const { players, roundInputs, setRoundInput } = useStore()

  const changeAmount = (id: string, amount: number) => {
    let next = (roundInputs[id] ?? 0) + amount

    if (next < 0 && next !== SPECIAL_PENALTY) {
      next = amount === SPECIAL_PENALTY ? SPECIAL_PENALTY : 0
    }

    setRoundInput({ ...roundInputs, [id]: next })
  }

  const setAmount = (id: string, value: string) => {
    const parsed = Number.parseInt(value, 10)
    let next = Number.isNaN(parsed) ? 0 : parsed

    if (next < 0 && next !== SPECIAL_PENALTY) {
      next = next < SPECIAL_PENALTY ? SPECIAL_PENALTY : 0
    }

    setRoundInput({ ...roundInputs, [id]: next })
  }

  return (
    <RoundCarousel
      players={players}
      renderPlayer={(player) => {
        const value = roundInputs[player.id] ?? 0

        return (
          <div className='flex flex-col items-center gap-3 w-full'>
            <div className='flex items-center gap-3 justify-center w-full'>
              <Button
                variant='secondary'
                size='icon'
                className='h-12 w-12 text-2xl font-bold active:bg-primary/30 shrink-0 select-none touch-manipulation'
                disabled={value <= 0}
                onClick={() => changeAmount(player.id, -1)}
                aria-label={`Restar un punto a ${player.name}`}
              >
                -
              </Button>
              <Input
                type='number'
                inputMode='numeric'
                value={value === 0 ? '' : value}
                placeholder='0'
                onChange={(event) => setAmount(player.id, event.target.value)}
                aria-label={`Puntos de ${player.name}`}
                className='w-20 text-center text-4xl font-semibold h-14 bg-background focus-visible:ring-1 focus-visible:ring-primary shadow-inner [&::-webkit-inner-spin-button]:appearance-none'
              />
              <Button
                variant='secondary'
                size='icon'
                className='h-12 w-12 text-2xl font-bold active:bg-primary/30 shrink-0 select-none touch-manipulation'
                onClick={() => changeAmount(player.id, 1)}
                aria-label={`Sumar un punto a ${player.name}`}
              >
                +
              </Button>
            </div>

            <div className='flex items-center gap-4 mt-2'>
              <Button
                variant='outline'
                size='sm'
                className='text-xs font-bold px-4 h-9 select-none touch-manipulation'
                disabled={value < 0}
                onClick={() => changeAmount(player.id, SPECIAL_PENALTY)}
              >
                -10 pts
              </Button>
              <Button
                variant='outline'
                size='sm'
                className='text-xs font-bold px-4 h-9 select-none touch-manipulation'
                onClick={() => changeAmount(player.id, 10)}
              >
                +10 pts
              </Button>
            </div>
          </div>
        )
      }}
    />
  )
}
