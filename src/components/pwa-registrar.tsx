'use client'

import { useEffect } from 'react'

export function PwaRegistrar() {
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

    const register = () => {
      navigator.serviceWorker.register('/sw.js').catch((error) => {
        console.error('Service worker registration failed', error)
      })
    }

    // The load event may already have fired by the time this effect runs.
    if (document.readyState === 'complete') {
      register()
      return
    }

    window.addEventListener('load', register, { once: true })
    return () => window.removeEventListener('load', register)
  }, [])

  return null
}
