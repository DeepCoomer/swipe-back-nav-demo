import { createContext } from 'react'

export interface LogEntry {
  id: number
  time: string
  message: string
}

export interface DebugLogContextValue {
  entries: LogEntry[]
  log: (message: string) => void
  clear: () => void
}

export const DebugLogContext = createContext<DebugLogContextValue | null>(null)
