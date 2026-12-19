import type { MetadataRoute } from 'next'
import { games } from '@/lib/data'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Anotador',
    short_name: 'Anotador',
    description: 'Anotador offline para juegos de cartas.',
    start_url: '/',
    display: 'standalone',
    background_color: '#09090b',
    theme_color: '#09090b',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/icon/192',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/icon/192',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/icon/512',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/icon/512',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png'
      }
    ],
    shortcuts: games.map((game) => ({
      name: game.name,
      short_name: game.name,
      description: game.description,
      url: `/${game.id}`,
      icons: [{ src: '/icon/192', sizes: '192x192', type: 'image/png' }]
    }))
  }
}
