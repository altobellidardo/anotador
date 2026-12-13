'use client'

import { memo, useCallback, useMemo, useState } from 'react'
import { ArrowDownCircle, ArrowUpCircle, MinusCircle, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { rankByScore } from '@/lib/ranking'
import type { RoundPlayer } from '@/common/types'
import type { RoundGameStore } from '@/stores/create-game-store'
import { DeletePlayerButton } from './delete-player-button'

const totalScore = (player: RoundPlayer) => player.scores.reduce((sum, score) => sum + score, 0)

interface Props {
  useStore: RoundGameStore
  /** Which total wins the hand: highest (Berenjena) or lowest (Pedro, Chinchon). */
  best: 'highest' | 'lowest'
  /** How a positive round is painted. Pedro and Chinchon only score against you. */
  positive?: 'success' | 'danger'
}

const SPECIAL_PENALTY = -10

interface EditingRound {
  playerId: string
  playerName: string
  roundIndex: number
}

/** Same floor the entry inputs apply: Berenjena never goes below zero, the other games allow only the -10 penalty. */
function clampRoundScore(value: number, positive: 'success' | 'danger') {
  if (positive === 'success') return Math.max(0, value)
  if (value < 0 && value !== SPECIAL_PENALTY) return value < SPECIAL_PENALTY ? SPECIAL_PENALTY : 0
  return value
}

export function RoundScoreboard({ useStore, best, positive = 'danger' }: Props) {
  const players = useStore((state) => state.players)
  const removePlayer = useStore((state) => state.removePlayer)
  const setRoundScore = useStore((state) => state.setRoundScore)
  const [editing, setEditing] = useState<EditingRound | null>(null)
  const [draft, setDraft] = useState('')

  const hasStarted = players.some((player) => player.scores.length > 0)

  const ranked = useMemo(() => {
    const totals = players.map(totalScore)
    const bestScore =
      players.length > 0 ? (best === 'highest' ? Math.max(...totals) : Math.min(...totals)) : 0

    return rankByScore(players, totalScore, best).map((entry) => ({
      ...entry,
      // Berenjena is not "winning" with everyone on zero, so a flat board
      // has no winner even though someone holds the best total.
      isWinner:
        hasStarted && entry.score === bestScore && (best === 'highest' ? entry.score > 0 : true),
    }))
  }, [players, best, hasStarted])

  const handleRemove = useCallback((id: string) => removePlayer(id), [removePlayer])

  const openEditor = useCallback(
    (playerId: string, playerName: string, roundIndex: number, currentScore: number) => {
      setEditing({ playerId, playerName, roundIndex })
      setDraft(String(currentScore))
    },
    []
  )

  const confirmEdit = () => {
    if (!editing) return
    const parsed = Number.parseInt(draft, 10)
    const value = clampRoundScore(Number.isNaN(parsed) ? 0 : parsed, positive)
    setRoundScore(editing.playerId, editing.roundIndex, value)
    setEditing(null)
  }

  return (
    <>
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {ranked.map(({ item: player, score, position, isWinner }) => (
          <PlayerCard
            key={player.id}
            player={player}
            score={score}
            position={hasStarted ? position : null}
            isWinner={isWinner}
            positive={positive}
            onRemove={handleRemove}
            onEditRound={openEditor}
          />
        ))}
      </div>

      <Drawer open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DrawerContent>
          <div className='mx-auto w-full max-w-sm'>
            <DrawerHeader>
              <DrawerTitle>Corregir ronda</DrawerTitle>
              <DrawerDescription>
                {editing ? `Ronda ${editing.roundIndex + 1} de ${editing.playerName}` : ''}
              </DrawerDescription>
            </DrawerHeader>

            <div className='px-4 pb-2'>
              <Input
                type='number'
                inputMode='numeric'
                value={draft}
                autoFocus
                onChange={(event) => setDraft(event.target.value)}
                aria-label='Puntos de la ronda'
                className='text-center text-4xl font-semibold h-14 bg-background focus-visible:ring-1 focus-visible:ring-primary shadow-inner'
              />
            </div>

            <DrawerFooter>
              <Button onClick={confirmEdit}>Confirmar</Button>
              <DrawerClose asChild>
                <Button variant='outline'>Cancelar</Button>
              </DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  )
}

interface PlayerCardProps {
  player: RoundPlayer
  score: number
  position: number | null
  isWinner: boolean
  positive: 'success' | 'danger'
  onRemove: (id: string) => void
  onEditRound: (
    playerId: string,
    playerName: string,
    roundIndex: number,
    currentScore: number
  ) => void
}

const PlayerCard = memo(function PlayerCard({
  player,
  score,
  position,
  isWinner,
  positive,
  onRemove,
  onEditRound,
}: PlayerCardProps) {
  return (
    <Card className='relative gap-0 overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border-primary/10 hover:border-primary/30 group'>
      <div className='absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none' />

      <CardHeader className='pb-3'>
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
            {isWinner && <Trophy className='size-5 shrink-0 text-amber-500 drop-shadow-sm' />}
          </CardTitle>
          <DeletePlayerButton playerName={player.name} onConfirm={() => onRemove(player.id)} />
        </div>
      </CardHeader>

      <CardContent className='flex flex-col gap-4'>
        <div className='flex items-baseline justify-between rounded-xl bg-linear-to-r from-primary/10 to-primary/5 px-4 py-3 shadow-inner ring-1 ring-primary/10'>
          <span className='text-xs font-bold uppercase tracking-widest text-primary/70'>Total</span>
          <span className='text-4xl font-black text-primary drop-shadow-sm tabular-nums'>
            {score}
          </span>
        </div>

        {player.scores.length > 0 && (
          <div className='flex flex-wrap gap-2 pt-1'>
            {player.scores.map((roundScore, round) => (
              <ScoreBadge
                key={round}
                round={round + 1}
                score={roundScore}
                positive={positive}
                playerName={player.name}
                onEdit={() => onEditRound(player.id, player.name, round, roundScore)}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
})

const ScoreBadge = memo(function ScoreBadge({
  round,
  score,
  positive,
  playerName,
  onEdit,
}: {
  round: number
  score: number
  positive: 'success' | 'danger'
  playerName: string
  onEdit: () => void
}) {
  const Icon = score > 0 ? ArrowUpCircle : score < 0 ? ArrowDownCircle : MinusCircle

  return (
    <button
      type='button'
      onClick={onEdit}
      aria-label={`Corregir ronda ${round} de ${playerName}: ${score} puntos`}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm transition-transform hover:scale-105 cursor-pointer touch-manipulation ring-1',
        score === 0 && 'bg-amber-500/15 text-amber-700 dark:text-amber-400 ring-amber-500/20',
        score > 0 &&
          positive === 'success' &&
          'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 ring-emerald-500/20',
        score > 0 &&
          positive === 'danger' &&
          'bg-rose-500/15 text-rose-700 dark:text-rose-400 ring-rose-500/20',
        score < 0 && 'bg-rose-500/15 text-rose-700 dark:text-rose-400 ring-rose-500/20'
      )}
    >
      <Icon className='size-3.5 opacity-70' />
      <span className='tabular-nums'>
        R{round}: {score}
      </span>
    </button>
  )
})
