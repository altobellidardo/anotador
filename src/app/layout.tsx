import type { Metadata, Viewport } from 'next'
import './globals.css'
import { PwaRegistrar } from '@/components/pwa-registrar'

export const metadata: Metadata = {
  title: 'Anotador de Puntos',
  description: 'Lleva el marcador de tus juegos de cartas favoritos de forma sencilla y rápida.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Anotador'
  },
  formatDetection: {
    telephone: false
  }
}

export const viewport: Viewport = {
  themeColor: '#09090b',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='es' className='dark'>
      <body className='antialiased relative min-h-dvh bg-background overflow-x-hidden'>
        <div aria-hidden='true' className='app-backdrop pointer-events-none fixed inset-0 z-0' />
        <div className='relative z-10 flex min-h-dvh flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]'>
          {children}
        </div>
        <PwaRegistrar />
      </body>
    </html>
  )
}
