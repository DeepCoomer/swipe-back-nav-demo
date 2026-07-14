import { useState } from 'react'
import type { LayerState } from '../types'

interface Props {
  layers: LayerState
  onChange: (key: keyof LayerState, value: boolean) => void
}

const LAYER_META: { key: keyof LayerState; label: string; description: string }[] = [
  {
    key: 'cssOverscroll',
    label: '1. overscroll-behavior-x: none',
    description: 'CSS on <html> asking the browser to suppress horizontal overscroll navigation.',
  },
  {
    key: 'cssTouchAction',
    label: '2. touch-action: manipulation',
    description: 'CSS on <html> limiting gesture handling to pan/pinch/tap, dropping swipe-nav gestures.',
  },
  {
    key: 'historyGuard',
    label: '3. History stack guard',
    description: 'Pushes an extra history entry on mount and re-pushes on popstate to absorb a back gesture.',
  },
  {
    key: 'blocker',
    label: '4. react-router useBlocker',
    description: 'Blocks in-app navigate()/<Link> transitions away from checkout while it is active.',
  },
]

export function SettingsDrawer({ layers, onChange }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`settings-drawer ${open ? 'open' : ''}`}>
      <button type="button" className="settings-toggle-btn" onClick={() => setOpen((o) => !o)}>
        {open ? 'Close settings ✕' : 'Defense layers ⚙'}
      </button>
      {open && (
        <div className="settings-panel">
          <h2>Defense layers</h2>
          <p className="settings-hint">Each toggle controls only its own layer — combine them to test what stops a real edge-swipe.</p>
          {LAYER_META.map(({ key, label, description }) => (
            <label key={key} className="settings-row">
              <input
                type="checkbox"
                checked={layers[key]}
                onChange={(e) => onChange(key, e.target.checked)}
              />
              <span>
                <strong>{label}</strong>
                <small>{description}</small>
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  )
}
