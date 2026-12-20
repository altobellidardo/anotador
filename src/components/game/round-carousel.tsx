'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { RoundPlayer } from '@/common/types'

interface Props {
  players: RoundPlayer[]
  /** Round input controls for a single player. */
  renderPlayer: (player: RoundPlayer) => ReactNode
}

export function RoundCarousel({ players, renderPlayer }: Props) {
  const trackRef = useRef<HTMLDivElement>(null)
  const prevBtnRef = useRef<HTMLButtonElement>(null)
  const nextBtnRef = useRef<HTMLButtonElement>(null)
  const pendingIndexRef = useRef<number | null>(null)
  const lastSettledRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const [announcement, setAnnouncement] = useState('')

  const total = players.length
  const hasMultiple = total > 1

  const getNearestIndex = useCallback(() => {
    const track = trackRef.current
    if (!track || track.children.length === 0) return 0
    const center = track.scrollLeft + track.clientWidth / 2
    let best = 0
    let bestDist = Infinity
    for (let i = 0; i < track.children.length; i++) {
      const slide = track.children[i] as HTMLElement
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2
      const dist = Math.abs(slideCenter - center)
      if (dist < bestDist) {
        bestDist = dist
        best = i
      }
    }
    return best
  }, [])

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current
      if (!track) return
      const clamped = Math.max(0, Math.min(total - 1, index))
      const slide = track.children[clamped] as HTMLElement | undefined
      if (!slide) return

      pendingIndexRef.current = clamped
      setActiveIndex(clamped)

      const targetLeft = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2
      track.scrollTo({ left: targetLeft })
    },
    [total]
  )

  const handlePrev = () => {
    const base = pendingIndexRef.current ?? activeIndex
    const next = Math.max(0, base - 1)
    if (next === 0 && document.activeElement === prevBtnRef.current) {
      nextBtnRef.current?.focus()
    }
    scrollToIndex(next)
  }

  const handleNext = () => {
    const base = pendingIndexRef.current ?? activeIndex
    const next = Math.min(total - 1, base + 1)
    if (next === total - 1 && document.activeElement === nextBtnRef.current) {
      prevBtnRef.current?.focus()
    }
    scrollToIndex(next)
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    let rafId = 0
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined
    const supportsScrollEnd = 'onscrollend' in window

    const onSettle = () => {
      const settled = getNearestIndex()
      pendingIndexRef.current = null
      setActiveIndex(settled)

      if (settled !== lastSettledRef.current) {
        lastSettledRef.current = settled
        const player = players[settled]
        if (player) {
          setAnnouncement(`${player.name}, jugador ${settled + 1} de ${total}`)
        }
      }
    }

    const onScroll = () => {
      if (pendingIndexRef.current === null && !rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0
          setActiveIndex((prev) => {
            const nearest = getNearestIndex()
            return nearest === prev ? prev : nearest
          })
        })
      }

      if (!supportsScrollEnd) {
        clearTimeout(fallbackTimer)
        fallbackTimer = setTimeout(onSettle, 120)
      }
    }

    track.addEventListener('scroll', onScroll, { passive: true })
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', onSettle, { passive: true })
    }

    return () => {
      track.removeEventListener('scroll', onScroll)
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', onSettle)
      }
      if (rafId) cancelAnimationFrame(rafId)
      clearTimeout(fallbackTimer)
    }
  }, [getNearestIndex, players, total])

  return (
    <section
      data-vaul-no-drag
      aria-roledescription='carousel'
      aria-label='Puntajes por jugador'
      className='relative mx-auto w-full max-w-sm select-none px-4'
    >
      <div className='relative'>
        {hasMultiple && (
          <>
            <Button
              ref={prevBtnRef}
              type='button'
              variant='outline'
              size='icon-sm'
              onClick={handlePrev}
              disabled={activeIndex === 0}
              aria-label='Jugador anterior'
              className='absolute top-1/2 left-0 z-10 -translate-x-2 -translate-y-1/2 rounded-full bg-background/90 shadow-sm touch-manipulation'
            >
              <ChevronLeft className='size-4' aria-hidden='true' />
            </Button>
            <Button
              ref={nextBtnRef}
              type='button'
              variant='outline'
              size='icon-sm'
              onClick={handleNext}
              disabled={activeIndex === total - 1}
              aria-label='Jugador siguiente'
              className='absolute top-1/2 right-0 z-10 translate-x-2 -translate-y-1/2 rounded-full bg-background/90 shadow-sm touch-manipulation'
            >
              <ChevronRight className='size-4' aria-hidden='true' />
            </Button>
          </>
        )}

        <div
          ref={trackRef}
          tabIndex={0}
          role='group'
          aria-label='Jugadores'
          className='no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-2 py-1 touch-manipulation motion-safe:scroll-smooth focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
        >
          {players.map((player, index) => (
            <div
              key={player.id}
              role='group'
              aria-roledescription='slide'
              aria-label={`${index + 1} de ${total}`}
              className='w-full shrink-0 snap-center'
            >
              <Card>
                <CardHeader>
                  <CardTitle className='truncate text-center'>{player.name}</CardTitle>
                </CardHeader>
                <CardContent className='flex min-h-36 items-center justify-center p-4 sm:p-6'>
                  {renderPlayer(player)}
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {hasMultiple && (
        <nav aria-label='Elegir jugador' className='mt-3 flex items-center justify-center gap-1'>
          {players.map((player, index) => {
            const isActive = index === activeIndex
            return (
              <button
                key={player.id}
                type='button'
                onClick={() => scrollToIndex(index)}
                aria-current={isActive ? 'true' : undefined}
                aria-label={`Ir a ${player.name}`}
                className='flex size-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring touch-manipulation'
              >
                <span
                  className={cn(
                    'block rounded-full transition-all duration-150',
                    isActive
                      ? 'h-2 w-5 bg-primary'
                      : 'size-2 bg-muted-foreground/35 hover:bg-muted-foreground/60'
                  )}
                />
              </button>
            )
          })}
        </nav>
      )}

      <p className='sr-only' role='status' aria-live='polite'>
        {announcement}
      </p>
    </section>
  )
}
