import { ViewTransition } from 'react'
import { GameSelector } from '@/components/game-selector'

function Home() {
  return (
    <ViewTransition
      enter={{
        'nav-forward': 'nav-forward',
        'nav-back': 'nav-back',
        default: 'none'
      }}
      exit={{
        'nav-forward': 'nav-forward',
        'nav-back': 'nav-back',
        default: 'none'
      }}
      default='none'
    >
      <main className='flex flex-1 flex-col'>
        <section className='flex flex-1 flex-col items-center justify-center px-4 pt-[calc(2.5rem+env(safe-area-inset-top))] pb-10 sm:py-16'>
          <div className='mx-auto flex w-full max-w-xl flex-col items-center gap-8 text-center'>
            <div className='flex flex-col gap-3'>
              <h1 className='text-4xl font-black tracking-tight text-foreground text-balance sm:text-5xl'>
                Anotador de partidas
              </h1>
              <p className='mx-auto max-w-sm text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg'>
                Elegí un juego y llevá el marcador al instante, incluso sin conexión.
              </p>
            </div>

            <GameSelector />
          </div>
        </section>
      </main>
    </ViewTransition>
  )
}

export default Home
