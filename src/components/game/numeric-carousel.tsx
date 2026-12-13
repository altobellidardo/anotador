'use client'

import { memo, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { RoundGameStore } from '@/stores/create-game-store'
import { RoundCarousel } from './round-carousel'

/** Special negative score (e.g. the Pedro card) that bypasses the zero floor. */
const SPECIAL_PENALTY = -10

interface Props {
  useStore: RoundGameStore
}

export function NumericRoundCarousel({ useStore }: Props) {
  const players = useStore((state) => state.players)

  return (
    <RoundCarousel
      players={players}
      renderPlayer={(player) => (
        <NumericPlayerInput useStore={useStore} playerId={player.id} playerName={player.name} />
      )}
    />
  )
}

interface PlayerInputProps {
  useStore: RoundGameStore
  playerId: string
  playerName: string
}

/**
 * Subscribes only to this player's input, so typing in one slide does not
 * re-render every other slide in the carousel.
 */
const NumericPlayerInput = memo(function NumericPlayerInput({
  useStore,
  playerId,
  playerName,
}: PlayerInputProps) {
  const value = useStore((state) => state.roundInputs[playerId] ?? 0)
  const setRoundInput = useStore((state) => state.setRoundInput)

  const changeAmount = useCallback(
    (amount: number) => {
      let next = value + amount

      if (next < 0 && next !== SPECIAL_PENALTY) {
        next = amount === SPECIAL_PENALTY ? SPECIAL_PENALTY : 0
      }

      setRoundInput({ [playerId]: next })
    },
    [playerId, setRoundInput, value]
  )

  const setAmount = useCallback(
    (raw: string) => {
      const parsed = Number.parseInt(raw, 10)
      let next = Number.isNaN(parsed) ? 0 : parsed

      if (next < 0 && next !== SPECIAL_PENALTY) {
        next = next < SPECIAL_PENALTY ? SPECIAL_PENALTY : 0
      }

      setRoundInput({ [playerId]: next })
    },
    [playerId, setRoundInput]
  )

  return (
    <div className='flex flex-col items-center gap-3 w-full'>
      <div className='flex items-center gap-3 justify-center w-full'>
        <Button
          variant='secondary'
          size='icon'
          className='h-12 w-12 text-2xl font-bold active:bg-primary/30 shrink-0 select-none touch-manipulation'
          disabled={value <= 0}
          onClick={() => changeAmount(-1)}
          aria-label={`Restar un punto a ${playerName}`}
        >
          -
        </Button>
        <Input
          type='number'
          inputMode='numeric'
          value={value === 0 ? '' : value}
          placeholder='0'
          onChange={(event) => setAmount(event.target.value)}
          aria-label={`Puntos de ${playerName}`}
          className='w-20 text-center text-4xl font-semibold h-14 bg-background focus-visible:ring-1 focus-visible:ring-primary shadow-inner [&::-webkit-inner-spin-button]:appearance-none'
        />
        <Button
          variant='secondary'
          size='icon'
          className='h-12 w-12 text-2xl font-bold active:bg-primary/30 shrink-0 select-none touch-manipulation'
          onClick={() => changeAmount(1)}
          aria-label={`Sumar un punto a ${playerName}`}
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
          onClick={() => changeAmount(SPECIAL_PENALTY)}
        >
          -10 pts
        </Button>
        <Button
          variant='outline'
          size='sm'
          className='text-xs font-bold px-4 h-9 select-none touch-manipulation'
          onClick={() => changeAmount(10)}
        >
          +10 pts
        </Button>
      </div>
    </div>
  )
})
