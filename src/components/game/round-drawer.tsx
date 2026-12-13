'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import { Plus, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ConfirmDrawer } from '@/components/confirm-drawer'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import type { RoundGameStore } from '@/stores/create-game-store'

interface Props {
  useStore: RoundGameStore
  /** Round input UI, shared with every round based game. */
  children: ReactNode
}

export function RoundDrawer({ useStore, children }: Props) {
  const roundCount = useStore((state) => state.players[0]?.scores.length ?? 0)
  const addRound = useStore((state) => state.addRound)
  const removeLastRound = useStore((state) => state.removeLastRound)
  const resetInputs = useStore((state) => state.resetInputs)
  const [open, setOpen] = useState(false)

  const confirm = () => {
    addRound()
    setOpen(false)
  }

  return (
    <div className='flex items-center justify-center gap-3'>
      <Drawer open={open} onOpenChange={setOpen} onClose={resetInputs}>
        <DrawerTrigger asChild>
          <Button className='gap-2'>
            <Plus className='size-4' />
            Anotar ronda
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          <div className='mx-auto w-full max-w-sm'>
            <DrawerHeader>
              <DrawerTitle>Anotar ronda</DrawerTitle>
              <DrawerDescription>Ingrese los puntos para cada jugador</DrawerDescription>
            </DrawerHeader>

            {children}

            <DrawerFooter>
              <Button onClick={confirm}>Confirmar</Button>
              <DrawerClose asChild>
                <Button variant='outline'>Cancelar</Button>
              </DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>

      {roundCount > 0 && (
        <ConfirmDrawer
          title='¿Deshacer última ronda?'
          description='Esta acción no se puede deshacer.'
          confirmFn={removeLastRound}
        >
          <Button variant='outline' className='gap-2'>
            <RotateCcw className='size-4' />
            Deshacer última
          </Button>
        </ConfirmDrawer>
      )}
    </div>
  )
}
