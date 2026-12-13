'use client'

import { useState } from 'react'
import { UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

interface Props {
  addPlayer: (name: string) => void
}

export function AddPlayers ({ addPlayer }: Props) {
  const [name, setName] = useState('')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim()) return
    addPlayer(name)
    setName('')
  }

  return (
    <Card className='border-dashed border-border'>
      <CardContent className='pt-0'>
        <form onSubmit={handleSubmit} className='flex gap-2'>
          <Input
            placeholder='Nombre del jugador'
            className='flex-1'
            name='newPlayerName'
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete='off'
          />
          <Button type='submit' disabled={!name.trim()}>
            <UserPlus className='size-4' />
            <span className='hidden sm:inline'>Agregar</span>
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
