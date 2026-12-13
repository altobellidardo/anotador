'use client'

import { Button } from '@/components/ui/button'
import type { RoundGameStore } from '@/stores/create-game-store'
import { RoundCarousel } from '../game/round-carousel'

/** Berenjena moves in fives: the first press jumps 5, then it steps by one. */
const STEP = 5

interface Props {
  useStore: RoundGameStore
}

export function BerenjenaCarousel ({ useStore }: Props) {
  const { players, roundInputs, setRoundInput } = useStore()

  const change = (id: string, amount: number) => {
    const next = Math.max(0, (roundInputs[id] ?? 0) + amount)
    setRoundInput({ ...roundInputs, [id]: next })
  }

  return (
    <RoundCarousel
      players={players}
      renderPlayer={(player) => {
        const value = roundInputs[player.id] ?? 0

        return (
          <div className='flex flex-col items-center gap-6'>
            <span className='text-4xl font-semibold tabular-nums'>{value}</span>
            <div className='flex items-center gap-2'>
              <Button
                variant='secondary'
                size='lg'
                className='text-xl font-bold active:bg-primary/30 select-none'
                disabled={value === 0}
                onClick={() => change(player.id, value > STEP ? -1 : value)}
                aria-label={`Restar a ${player.name}`}
              >
                -
              </Button>
              <Button
                variant='secondary'
                size='lg'
                className='text-xl font-bold active:bg-primary/30 select-none'
                onClick={() => change(player.id, value === 0 ? STEP : 1)}
                aria-label={`Sumar a ${player.name}`}
              >
                +
              </Button>
            </div>
          </div>
        )
      }}
    />
  )
}
