import { useDebugLog } from '../hooks/useDebugLog'

export function DebugLogPanel() {
  const { entries, clear } = useDebugLog()

  return (
    <div className="debug-log-panel">
      <div className="debug-log-header">
        <span>Debug log</span>
        <button type="button" onClick={clear}>
          clear
        </button>
      </div>
      <ol className="debug-log-list">
        {entries.length === 0 && <li className="debug-log-empty">no events yet</li>}
        {entries.map((entry) => (
          <li key={entry.id}>
            <span className="debug-log-time">{entry.time}</span> {entry.message}
          </li>
        ))}
      </ol>
    </div>
  )
}
