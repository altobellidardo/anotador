'use client'

import { useEffect, useRef, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function PwaRegistrar() {
  const waitingWorkerRef = useRef<ServiceWorker | null>(null)
  const [updateAvailable, setUpdateAvailable] = useState(false)

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return

    // In development the service worker caches hashed chunks that change on
    // every rebuild, so a reload can hydrate against stale JavaScript. Drop any
    // leftover registration from an earlier visit instead of registering.
    if (process.env.NODE_ENV !== 'production') {
      const unregister = async () => {
        const registrations = await navigator.serviceWorker.getRegistrations()
        await Promise.all(registrations.map((registration) => registration.unregister()))

        if (!('caches' in window)) return
        const keys = await caches.keys()
        await Promise.all(keys.map((key) => caches.delete(key)))
      }

      unregister().catch(() => {})
      return
    }

    let refreshing = false
    const onControllerChange = () => {
      if (refreshing) return
      refreshing = true
      window.location.reload()
    }

    navigator.serviceWorker.addEventListener('controllerchange', onControllerChange)

    const watchRegistration = (registration: ServiceWorkerRegistration) => {
      if (registration.waiting) {
        waitingWorkerRef.current = registration.waiting
        setUpdateAvailable(true)
      }

      registration.addEventListener('updatefound', () => {
        const installing = registration.installing
        if (!installing) return

        installing.addEventListener('statechange', () => {
          if (installing.state === 'installed' && navigator.serviceWorker.controller) {
            waitingWorkerRef.current = installing
            setUpdateAvailable(true)
          }
        })
      })
    }

    const register = () => {
      navigator.serviceWorker
        .register('/sw.js')
        .then(watchRegistration)
        .catch((error) => {
          console.error('Service worker registration failed', error)
        })
    }

    // The load event may already have fired by the time this effect runs.
    if (document.readyState === 'complete') {
      register()
    } else {
      window.addEventListener('load', register, { once: true })
    }

    return () => {
      window.removeEventListener('load', register)
      navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange)
    }
  }, [])

  const applyUpdate = () => {
    waitingWorkerRef.current?.postMessage({ type: 'SKIP_WAITING' })
  }

  if (!updateAvailable) return null

  return (
    <div
      role='status'
      aria-live='polite'
      className='fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 z-50 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-lg'
    >
      <span className='text-sm font-medium text-foreground'>Nueva versión disponible</span>
      <Button size='sm' onClick={applyUpdate} className='shrink-0 gap-1.5 touch-manipulation'>
        <RefreshCw className='size-3.5' aria-hidden='true' />
        Actualizar
      </Button>
    </div>
  )
}
