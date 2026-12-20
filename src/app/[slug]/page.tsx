import { ViewTransition } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { GAMES_ID } from '@/common/constants'
import { games } from '@/lib/data'
import { getGame } from '@/lib/getGame'

const Truco = dynamic(() => import('@/components/truco/index'))
const Berenjena = dynamic(() => import('@/components/berenjena/index'))
const Chancho = dynamic(() => import('@/components/chancho/index'))
const Pedro = dynamic(() => import('@/components/pedro/index'))
const Chinchon = dynamic(() => import('@/components/chinchon/index'))

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.id }))
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const game = getGame(slug)
  if (!game) return { title: 'Juego no encontrado' }
  return {
    title: `${game.name} - Marcador de Cartas`,
    description: game.description
  }
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const game = getGame(slug)

  if (!game) {
    notFound()
  }

  let screen = null
  switch (game.id) {
    case GAMES_ID.TRUCO:
      screen = <Truco />
      break
    case GAMES_ID.BERENJENA:
      screen = <Berenjena />
      break
    case GAMES_ID.CHANCHO:
      screen = <Chancho />
      break
    case GAMES_ID.PEDRO:
      screen = <Pedro />
      break
    case GAMES_ID.CHINCHON:
      screen = <Chinchon />
      break
  }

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
      {screen}
    </ViewTransition>
  )
}
