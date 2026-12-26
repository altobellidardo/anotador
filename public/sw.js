const CACHE_NAME = 'anotador-v7'
const APP_SHELL = [
  '/',
  '/truco',
  '/berenjena',
  '/chancho',
  '/pedro',
  '/chinchon',
  '/el-pintor',
  '/manifest.webmanifest',
  '/icon.svg',
  '/icon/192',
  '/icon/512',
  '/apple-icon'
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME)
      // One failing route must not abort the whole install.
      await Promise.allSettled(APP_SHELL.map((path) => cache.add(path)))
    })()
  )
})

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') {
    self.skipWaiting()
  }
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      await self.clients.claim()
    })()
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event

  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname === '/sw.js') return

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME)
      const cached = await cache.match(request)

      const network = fetch(request)
        .then((response) => {
          if (response.ok && response.type === 'basic') {
            cache.put(request, response.clone())
          }
          return response
        })
        .catch(() => null)

      // Navigations go to the network first so a deploy is picked up right away,
      // and fall back to the cached shell when offline.
      if (request.mode === 'navigate') {
        return (await network) ?? cached ?? (await cache.match('/')) ?? Response.error()
      }

      // Everything else is served from cache while the network response refreshes it.
      return cached ?? (await network) ?? Response.error()
    })()
  )
})
