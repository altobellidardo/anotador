'use client'

import { useCallback, useSyncExternalStore } from 'react'

type PersistApi = {
  hasHydrated: () => boolean
  onFinishHydration: (callback: () => void) => () => void
  rehydrate: () => Promise<void> | void
}

type PersistedStore = {
  persist?: PersistApi
}

const getServerSnapshot = () => false

/**
 * All persisted stores skip hydration on creation, so the server render and
 * the first client render both start from the initial state. This hook
 * rehydrates once subscribed and reports when the persisted state is ready.
 *
 * `persist` is missing on the server, where zustand bails out because there is
 * no storage, so every access is guarded.
 */
export function useStoreHydration(store: PersistedStore) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const persist = store.persist
      if (!persist) return () => {}

      const unsubscribe = persist.onFinishHydration(onChange)
      persist.rehydrate()

      return unsubscribe
    },
    [store]
  )

  const getSnapshot = useCallback(() => store.persist?.hasHydrated() ?? true, [store])

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
