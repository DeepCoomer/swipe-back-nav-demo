import { useRef } from 'react'
import { unstable_useBlocker as useBlocker, type unstable_Blocker as Blocker } from 'react-router-dom'
import { useDebugLog } from './useDebugLog'

/**
 * Layer 4: react-router's data-router blocker (still `unstable_useBlocker`
 * as of react-router-dom 6.11.2, stabilized to `useBlocker` in later 6.x
 * releases). It intercepts in-app navigate()/<Link> transitions (and, on
 * some browsers, POP transitions from the back/forward button) away from
 * checkout, except the explicit "Complete Order" transition to /confirmation.
 */
export function useNavigationBlocker(enabled: boolean): Blocker {
  const { log } = useDebugLog()
  const enabledRef = useRef(enabled)
  enabledRef.current = enabled

  return useBlocker(({ currentLocation, nextLocation }) => {
    const samePath = nextLocation.pathname === currentLocation.pathname
    const shouldBlock = enabledRef.current && !samePath && nextLocation.pathname !== '/confirmation'
    queueMicrotask(() => {
      log(`useBlocker: ${shouldBlock ? 'BLOCK' : 'ALLOW'} ${currentLocation.pathname} -> ${nextLocation.pathname}`)
    })
    return shouldBlock
  })
}
