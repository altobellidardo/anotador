'use client'

import { ArrowDownCircle, ArrowUpCircle, MinusCircle, Trash2, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { RoundPlayer } from '@/common/types'
import type { RoundGameStore } from '@/stores/create-game-store'

const totalScore = (player: RoundPlayer) => player.scores.reduce((sum, score) => sum + score, 0)

interface Props {
  useStore: RoundGameStore
  /** Which total wins the hand: highest (Berenjena) or lowest (Pedro, Chinchon). */
  best: 'highest' | 'lowest'
  /** How a positive round is painted. Pedro and Chinchon only score against you. */
  positive?: 'success' | 'danger'
}

export function RoundScoreboard({ useStore, best, positive = 'danger' }: Props) {
  const { players, removePlayer } = useStore()

  const totals = players.map(totalScore)
  const bestScore =
    players.length > 0 ? (best === 'highest' ? Math.max(...totals) : Math.min(...totals)) : 0
  const hasStarted = players.some((player) => player.scores.length > 0)

  const isWinner = (score: number) => {
    if (!hasStarted) return false
    return best === 'highest' ? score === bestScore && score > 0 : score === bestScore
  }

  return (
    <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
      {players.map((player) => {
        const score = totalScore(player)

        return (
          <Card
            key={player.id}
            className='relative gap-0 overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border-primary/10 hover:border-primary/30 group'
          >
            <div className='absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none' />

            <CardHeader className='pb-3'>
              <div className='flex items-start justify-between'>
                <CardTitle className='text-lg flex items-center gap-2 truncate pr-2'>
                  {player.name}
                  {isWinner(score) && <Trophy className='size-5 text-amber-500 drop-shadow-sm' />}
                </CardTitle>
                <Button
                  variant='ghost'
                  size='icon-sm'
                  onClick={() => removePlayer(player.id)}
                  className='text-muted-foreground hover:text-destructive hover:bg-destructive/10 active:scale-95 transition-all z-10 touch-manipulation focus-visible:ring-2 focus-visible:ring-destructive/50'
                  aria-label={`Eliminar ${player.name}`}
                >
                  <Trash2 className='size-4' />
                </Button>
              </div>
            </CardHeader>

            <CardContent className='flex flex-col gap-4'>
              <div className='flex items-baseline justify-between rounded-xl bg-linear-to-r from-primary/10 to-primary/5 px-4 py-3 shadow-inner ring-1 ring-primary/10'>
                <span className='text-xs font-bold uppercase tracking-widest text-primary/70'>
                  Total
                </span>
                <span className='text-4xl font-black text-primary drop-shadow-sm tabular-nums'>
                  {score}
                </span>
              </div>

              {player.scores.length > 0 && (
                <div className='flex flex-wrap gap-2 pt-1'>
                  {player.scores.map((roundScore, round) => {
                    const Icon =
                      roundScore > 0
                        ? ArrowUpCircle
                        : roundScore < 0
                          ? ArrowDownCircle
                          : MinusCircle

                    return (
                      <span
                        key={`${player.id}-round-${round}`}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm transition-transform hover:scale-105 cursor-default ring-1',
                          roundScore === 0 &&
                            'bg-amber-500/15 text-amber-700 dark:text-amber-400 ring-amber-500/20',
                          roundScore > 0 &&
                            positive === 'success' &&
                            'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 ring-emerald-500/20',
                          roundScore > 0 &&
                            positive === 'danger' &&
                            'bg-rose-500/15 text-rose-700 dark:text-rose-400 ring-rose-500/20',
                          roundScore < 0 &&
                            'bg-rose-500/15 text-rose-700 dark:text-rose-400 ring-rose-500/20'
                        )}
                      >
                        <Icon className='size-3.5 opacity-70' />
                        <span className='tabular-nums'>
                          R{round + 1}: {roundScore}
                        </span>
                      </span>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
