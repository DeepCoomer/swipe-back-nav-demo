import { useContext } from 'react'
import { DebugLogContext } from '../context/debugLogContextObject'

export function useDebugLog() {
  const ctx = useContext(DebugLogContext)
  if (!ctx) throw new Error('useDebugLog must be used within a DebugLogProvider')
  return ctx
}
