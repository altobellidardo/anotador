'use client'

import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ConfirmDrawer } from '@/components/confirm-drawer'

interface Props {
  playerName: string
  onConfirm: () => void
}

/** Trash button that asks before removing a player and everything they scored. */
export function DeletePlayerButton({ playerName, onConfirm }: Props) {
  return (
    <ConfirmDrawer
      title={`¿Eliminar a ${playerName}?`}
      description='Se borran el jugador y todos sus puntos. Esta acción no se puede deshacer.'
      confirmFn={onConfirm}
    >
      <Button
        variant='ghost'
        size='icon-sm'
        className='text-muted-foreground hover:text-destructive hover:bg-destructive/10 active:scale-95 transition-all z-10 touch-manipulation focus-visible:ring-2 focus-visible:ring-destructive/50'
        aria-label={`Eliminar ${playerName}`}
      >
        <Trash2 className='size-4' />
      </Button>
    </ConfirmDrawer>
  )
}
