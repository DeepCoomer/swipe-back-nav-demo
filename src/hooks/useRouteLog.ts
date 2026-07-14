import { useEffect } from 'react'
import { useDebugLog } from './useDebugLog'

export function useRouteLog(routeName: string) {
  const { log } = useDebugLog()

  useEffect(() => {
    log(`mount: ${routeName}`)
    return () => log(`unmount: ${routeName}`)
  }, [routeName, log])
}
