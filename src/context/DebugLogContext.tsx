import { useCallback, useRef, useState, type ReactNode } from 'react'
import { DebugLogContext, type LogEntry } from './debugLogContextObject'

const MAX_ENTRIES = 15

function formatTime(date: Date) {
  return date.toISOString().slice(11, 23) // HH:MM:SS.mmm
}

export function DebugLogProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<LogEntry[]>([])
  const idRef = useRef(0)

  const log = useCallback((message: string) => {
    idRef.current += 1
    const entry: LogEntry = { id: idRef.current, time: formatTime(new Date()), message }
    setEntries((prev) => [entry, ...prev].slice(0, MAX_ENTRIES))
  }, [])

  const clear = useCallback(() => setEntries([]), [])

  return (
    <DebugLogContext.Provider value={{ entries, log, clear }}>{children}</DebugLogContext.Provider>
  )
}
