'use client'

import { memo, useCallback, useMemo } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { DeletePlayerButton } from '../game/delete-player-button'
import { useChancho } from '@/stores/chancho'
import { GAME_CONFIG } from '@/common/constants'
import { rankByScore } from '@/lib/ranking'
import { cn } from '@/lib/utils'
import type { ChanPlayer } from '@/common/types'

const LETTERS = 'CHANCHO'.split('')

function Letter({ active, text }: { active: boolean; text: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-xl size-10 sm:size-12 lg:size-14 text-xl sm:text-2xl lg:text-3xl font-black shadow-sm ring-1 ring-primary/10 transition-all duration-300 transform',
        active
          ? 'bg-linear-to-b from-primary to-primary/80 text-primary-foreground shadow-md scale-110 -translate-y-1'
          : 'bg-linear-to-b from-primary/10 to-primary/5 text-primary/40'
      )}
    >
      {text}
    </span>
  )
}

export function ChanchoScore() {
  const players = useChancho((state) => state.players)
  const removePlayer = useChancho((state) => state.removePlayer)
  const incScore = useChancho((state) => state.incScore)
  const decScore = useChancho((state) => state.decScore)

  const hasStarted = players.some((player) => player.score > 0)

  // Fewer letters is better, so the puesto goes to the lowest score. The
  // store keeps insertion order; this ordering only exists in the view.
  const ranked = useMemo(() => rankByScore(players, (player) => player.score, 'lowest'), [players])

  const handleRemove = useCallback((id: string) => removePlayer(id), [removePlayer])
  const handleInc = useCallback((id: string) => incScore(id), [incScore])
  const handleDec = useCallback((id: string) => decScore(id), [decScore])

  return (
    <div className='grid gap-4 sm:grid-cols-2'>
      {ranked.map(({ item: player, position }) => (
        <PlayerCard
          key={player.id}
          player={player}
          position={hasStarted ? position : null}
          onRemove={handleRemove}
          onInc={handleInc}
          onDec={handleDec}
        />
      ))}
    </div>
  )
}

interface PlayerCardProps {
  player: ChanPlayer
  position: number | null
  onRemove: (id: string) => void
  onInc: (id: string) => void
  onDec: (id: string) => void
}

const PlayerCard = memo(function PlayerCard({
  player,
  position,
  onRemove,
  onInc,
  onDec,
}: PlayerCardProps) {
  const maxScore = GAME_CONFIG.CHANCHO.MAX_SCORE

  return (
    <Card
      className={cn(
        'relative gap-0 overflow-hidden transform transition-all duration-300 hover:shadow-xl border-primary/10 hover:border-primary/30 group',
        player.score >= maxScore && 'bg-red-500/50'
      )}
    >
      <div className='absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none' />

      <CardHeader className='pb-2'>
        <div className='flex items-start justify-between'>
          <CardTitle className='text-lg flex items-center gap-2 truncate pr-2'>
            {position !== null && (
              <span
                className='inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary tabular-nums shrink-0'
                aria-label={`Puesto ${position}`}
              >
                #{position}
              </span>
            )}
            <span className='truncate'>{player.name}</span>
          </CardTitle>
          <DeletePlayerButton playerName={player.name} onConfirm={() => onRemove(player.id)} />
        </div>
      </CardHeader>

      <CardContent className='flex flex-col gap-6 pt-2'>
        <div
          className='flex justify-center gap-1 sm:gap-2 items-center px-1 py-2 w-full'
          aria-label={`Puntuación de ${player.name}`}
        >
          {LETTERS.map((letter, index) => (
            <Letter key={index} active={player.score >= index + 1} text={letter} />
          ))}
        </div>

        <div className='flex items-center gap-3'>
          <Button
            variant='secondary'
            size='lg'
            className='flex-1 h-14 text-xl font-bold rounded-xl active:bg-primary/30 hover:bg-primary/20 transition-colors select-none touch-manipulation focus-visible:ring-2 focus-visible:ring-primary/50'
            onClick={() => onInc(player.id)}
            disabled={player.score >= maxScore}
            aria-label={`Aumentar puntuación de ${player.name}`}
          >
            <ArrowUp className='size-6' />
          </Button>
          <Button
            variant='secondary'
            size='lg'
            className='flex-1 h-14 text-xl font-bold rounded-xl active:bg-red-500/30 hover:bg-red-500/20 hover:text-red-600 transition-colors select-none touch-manipulation focus-visible:ring-2 focus-visible:ring-red-500/50'
            onClick={() => onDec(player.id)}
            disabled={player.score <= 0}
            aria-label={`Disminuir puntuación de ${player.name}`}
          >
            <ArrowDown className='size-6' />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
})
