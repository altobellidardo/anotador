'use client'

import { memo, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import type { RoundGameStore } from '@/stores/create-game-store'
import { stepBerenjenaScore } from '@/lib/scoring'
import { RoundCarousel } from '../game/round-carousel'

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
  playerName
}: PlayerInputProps) {
  const value = useStore((state) => state.roundInputs[playerId] ?? 0)
  const setRoundInput = useStore((state) => state.setRoundInput)

  const change = useCallback(
    (direction: 'inc' | 'dec') => {
      setRoundInput({ [playerId]: stepBerenjenaScore(value, direction) })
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
          className='text-xl font-bold active:bg-primary/30 select-none touch-manipulation'
          disabled={value === 0}
          onClick={() => change('dec')}
          aria-label={`Restar a ${playerName}`}
        >
          -
        </Button>
        <Button
          variant='secondary'
          size='lg'
          className='text-xl font-bold active:bg-primary/30 select-none touch-manipulation'
          onClick={() => change('inc')}
          aria-label={`Sumar a ${playerName}`}
        >
          +
        </Button>
      </div>
    </div>
  )
})
