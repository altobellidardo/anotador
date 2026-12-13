'use client'

import { memo, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import type { RoundGameStore } from '@/stores/create-game-store'
import { RoundCarousel } from '../game/round-carousel'

/** Berenjena moves in fives: the first press jumps 5, then it steps by one. */
const STEP = 5

interface Props {
  useStore: RoundGameStore
}

export function BerenjenaCarousel({ useStore }: Props) {
  const players = useStore((state) => state.players)

  return (
    <RoundCarousel
      players={players}
      renderPlayer={(player) => (
        <BerenjenaPlayerInput useStore={useStore} playerId={player.id} playerName={player.name} />
      )}
    />
  )
}

interface PlayerInputProps {
  useStore: RoundGameStore
  playerId: string
  playerName: string
}

/** Subscribes only to this player's input so a tap re-renders just this slide. */
const BerenjenaPlayerInput = memo(function BerenjenaPlayerInput({
  useStore,
  playerId,
  playerName,
}: PlayerInputProps) {
  const value = useStore((state) => state.roundInputs[playerId] ?? 0)
  const setRoundInput = useStore((state) => state.setRoundInput)

  const change = useCallback(
    (amount: number) => {
      setRoundInput({ [playerId]: Math.max(0, value + amount) })
    },
    [playerId, setRoundInput, value]
  )

  return (
    <div className='flex flex-col items-center gap-6'>
      <span className='text-4xl font-semibold tabular-nums'>{value}</span>
      <div className='flex items-center gap-2'>
        <Button
          variant='secondary'
          size='lg'
          className='text-xl font-bold active:bg-primary/30 select-none'
          disabled={value === 0}
          onClick={() => change(value > STEP ? -1 : value)}
          aria-label={`Restar a ${playerName}`}
        >
          -
        </Button>
        <Button
          variant='secondary'
          size='lg'
          className='text-xl font-bold active:bg-primary/30 select-none'
          onClick={() => change(value === 0 ? STEP : 1)}
          aria-label={`Sumar a ${playerName}`}
        >
          +
        </Button>
      </div>
    </div>
  )
})
