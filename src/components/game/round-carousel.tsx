import type { ReactNode } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import type { RoundPlayer } from '@/common/types'

interface Props {
  players: RoundPlayer[]
  /** Round input controls for a single player. */
  renderPlayer: (player: RoundPlayer) => ReactNode
}

export function RoundCarousel ({ players, renderPlayer }: Props) {
  return (
    <Carousel className='w-[65vw] max-w-[260px] sm:max-w-xs mx-auto select-none'>
      <CarouselContent>
        {players.map((player) => (
          <CarouselItem key={player.id}>
            <div className='p-1'>
              <Card>
                <CardHeader>
                  <CardTitle className='text-center'>{player.name}</CardTitle>
                </CardHeader>
                <CardContent className='flex h-36 items-center justify-center p-6'>
                  {renderPlayer(player)}
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
