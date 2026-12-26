'use client'

import { useState } from 'react'
import { Shuffle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { PAINTER_CATEGORIES, pickNextCategory } from '@/lib/painter-categories'

export function CategoryCard() {
  const [current, setCurrent] = useState<string | null>(null)
  const [used, setUsed] = useState<string[]>([])

  const drawNext = () => {
    const result = pickNextCategory(used)
    setCurrent(result.category)
    setUsed(result.used)
  }

  return (
    <Card className='border-primary/15 py-4'>
      <CardContent className='flex items-center justify-between gap-3 px-4'>
        <div className='min-w-0 flex-1'>
          <p className='text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
            Categoría para dibujar
          </p>
          <p className='truncate text-lg font-bold text-foreground' aria-live='polite'>
            {current ?? 'Tocá para sortear'}
          </p>
          {used.length > 0 && (
            <p className='text-xs text-muted-foreground tabular-nums'>
              {used.length} / {PAINTER_CATEGORIES.length} usadas
            </p>
          )}
        </div>
        <Button
          type='button'
          variant='secondary'
          size='sm'
          onClick={drawNext}
          className='shrink-0 gap-1.5 touch-manipulation'
        >
          <Shuffle className='size-4' aria-hidden='true' />
          Nueva categoría
        </Button>
      </CardContent>
    </Card>
  )
}
