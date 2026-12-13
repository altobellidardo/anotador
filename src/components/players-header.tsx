import { Play, Redo2, RotateCcw, Undo2 } from 'lucide-react'
import { ConfirmDrawer } from './confirm-drawer'
import { Button } from './ui/button'

interface PlayersHeaderProps {
  playersCount: number
  roundCount?: number
  onReset: () => void
  /** Starts over keeping the players. Hidden when there is no progress to clear. */
  onNewGame?: () => void
  onUndo?: () => void
  onRedo?: () => void
  canUndo?: boolean
  canRedo?: boolean
}

export function PlayersHeader({
  playersCount,
  roundCount = 0,
  onReset,
  onNewGame,
  onUndo,
  onRedo,
  canUndo = false,
  canRedo = false,
}: PlayersHeaderProps) {
  const makeText = () => {
    if (roundCount && roundCount > 0) return `Ronda ${roundCount}`
    if (playersCount === 0) return 'Agrega jugadores para comenzar'
    return `${playersCount} jugador${playersCount === 1 ? '' : 'es'}`
  }

  return (
    <div className='flex flex-wrap items-center justify-between gap-2'>
      <p className='text-sm text-muted-foreground'>{makeText()}</p>

      <div className='flex items-center gap-2'>
        {onUndo && (
          <Button
            variant='ghost'
            size='icon-sm'
            onClick={onUndo}
            disabled={!canUndo}
            aria-label='Deshacer'
            className='touch-manipulation'
          >
            <Undo2 className='size-4' />
          </Button>
        )}
        {onRedo && (
          <Button
            variant='ghost'
            size='icon-sm'
            onClick={onRedo}
            disabled={!canRedo}
            aria-label='Rehacer'
            className='touch-manipulation'
          >
            <Redo2 className='size-4' />
          </Button>
        )}

        {onNewGame && (
          <ConfirmDrawer
            title='¿Nueva partida?'
            description='Se limpian los puntos y se mantienen los jugadores. Podés deshacerlo con el botón de deshacer.'
            confirmFn={onNewGame}
          >
            <Button variant='outline' size='sm' className='touch-manipulation'>
              <Play className='size-4' />
              Nueva partida
            </Button>
          </ConfirmDrawer>
        )}

        <ConfirmDrawer
          title='Reiniciar juego'
          description='¿Estás seguro de que quieres reiniciar el juego? Se perderán todos los datos.'
          confirmFn={onReset}
        >
          <Button
            variant='outline'
            size='sm'
            disabled={playersCount === 0}
            className='touch-manipulation'
          >
            <RotateCcw className='size-4' />
            Reiniciar
          </Button>
        </ConfirmDrawer>
      </div>
    </div>
  )
}
