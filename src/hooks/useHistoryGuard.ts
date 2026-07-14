import { useEffect, useRef } from 'react'
import { useDebugLog } from './useDebugLog'

/**
 * Layer 3: pushes a dummy history entry on mount so a single back/swipe
 * gesture pops it instead of leaving the route, and re-pushes on every
 * popstate to keep absorbing repeated attempts while enabled.
 */
export function useHistoryGuard(enabled: boolean) {
  const { log } = useDebugLog()
  const guardedRef = useRef(false)

  useEffect(() => {
    if (!enabled) {
      guardedRef.current = false
      return
    }

    if (!guardedRef.current) {
      window.history.pushState({ swipeGuard: true }, '', window.location.href)
      log('pushState: history guard entry added')
      guardedRef.current = true
    }

    const handlePopState = () => {
      log('popstate: detected, re-pushing history guard entry')
      window.history.pushState({ swipeGuard: true }, '', window.location.href)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [enabled, log])
}
