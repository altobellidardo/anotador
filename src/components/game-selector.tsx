import { ViewTransition } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { games } from '@/lib/data'

export function GameSelector() {
  return (
    <nav aria-label='Juegos disponibles' className='grid w-full gap-3 sm:grid-cols-2'>
      {games.map((game) => {
        const Icon = game.icon
        return (
          <Link
            key={game.id}
            href={`/${game.id}`}
            transitionTypes={['nav-forward']}
            className='group flex items-center gap-3.5 rounded-2xl border border-border/70 bg-card/85 p-4 text-left shadow-sm transition-all duration-150 hover:border-foreground/25 hover:bg-card active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring touch-manipulation'
          >
            <span className='flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15'>
              <Icon className='size-5' aria-hidden='true' />
            </span>
            <span className='min-w-0 flex-1'>
              <ViewTransition name={`game-title-${game.id}`} share='morph' default='none'>
                <span className='block w-fit truncate text-base font-semibold text-foreground'>
                  {game.name}
                </span>
              </ViewTransition>
              <span className='block truncate text-xs text-muted-foreground'>
                {game.description}
              </span>
            </span>
            <ChevronRight
              className='size-4 shrink-0 text-muted-foreground/60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-foreground'
              aria-hidden='true'
            />
          </Link>
        )
      })}
    </nav>
  )
}
