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

  // Keep cards in insertion order so +/- buttons never jump under the finger
  // while tapping. Only the #position badge reflects the live ranking.
  const positions = useMemo(() => {
    const map = new Map<string, number>()
    for (const entry of rankByScore(players, (player) => player.score, 'lowest')) {
      map.set(entry.item.id, entry.position)
    }
    return map
  }, [players])

  const handleRemove = useCallback((id: string) => removePlayer(id), [removePlayer])
  const handleInc = useCallback((id: string) => incScore(id), [incScore])
  const handleDec = useCallback((id: string) => decScore(id), [decScore])

  return (
    <div className='grid gap-4 sm:grid-cols-2'>
      {players.map((player) => (
        <PlayerCard
          key={player.id}
          player={player}
          position={hasStarted ? (positions.get(player.id) ?? null) : null}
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
  onDec
}: PlayerCardProps) {
  const maxScore = GAME_CONFIG.CHANCHO.MAX_SCORE

  return (
    <Card
      className={cn(
        'relative gap-0 overflow-hidden transition-colors duration-200 border-primary/10 hover:border-primary/30',
        player.score >= maxScore && 'border-destructive/60 bg-destructive/15'
      )}
    >
      <CardHeader className='pb-2'>
        <div className='flex items-start justify-between gap-2'>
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
            {player.score >= maxScore && (
              <span className='inline-flex shrink-0 items-center rounded-full bg-destructive/20 px-2 py-0.5 text-xs font-semibold text-destructive'>
                Perdió
              </span>
            )}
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
            className='flex-1 h-14 text-xl font-bold rounded-xl active:bg-destructive/30 hover:bg-destructive/15 hover:text-destructive transition-colors select-none touch-manipulation focus-visible:ring-2 focus-visible:ring-destructive/50'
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
