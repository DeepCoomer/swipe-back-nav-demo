import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDebugLog } from '../hooks/useDebugLog'
import { useRouteLog } from '../hooks/useRouteLog'
import { useHistoryGuard } from '../hooks/useHistoryGuard'
import { useNavigationBlocker } from '../hooks/useNavigationBlocker'
import { SettingsDrawer } from '../components/SettingsDrawer'
import { DEFAULT_LAYERS, type LayerState } from '../types'

const STEPS = ['Cart', 'Shipping', 'Payment', 'Review', 'Processing']
const STEP_DURATION_MS = 3000
const STORAGE_KEY = 'swipe-demo-layers'

function loadLayers(): LayerState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_LAYERS
    return { ...DEFAULT_LAYERS, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_LAYERS
  }
}

export function Checkout() {
  useRouteLog('Checkout')
  const { log } = useDebugLog()
  const navigate = useNavigate()

  const [layers, setLayers] = useState<LayerState>(loadLayers)
  const [stepIndex, setStepIndex] = useState(0)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(layers))
  }, [layers])

  // Layer 1: overscroll-behavior-x: none
  useEffect(() => {
    document.documentElement.classList.toggle('guard-overscroll', layers.cssOverscroll)
    return () => document.documentElement.classList.remove('guard-overscroll')
  }, [layers.cssOverscroll])

  // Layer 2: touch-action: manipulation
  useEffect(() => {
    document.documentElement.classList.toggle('guard-touch-action', layers.cssTouchAction)
    return () => document.documentElement.classList.remove('guard-touch-action')
  }, [layers.cssTouchAction])

  // Layer 3: history stack guard
  useHistoryGuard(layers.historyGuard)

  // Layer 4: react-router useBlocker
  const blocker = useNavigationBlocker(layers.blocker)

  // Auto-advance the wizard step, stopping at "Processing"
  useEffect(() => {
    if (stepIndex >= STEPS.length - 1) return
    const timer = setTimeout(() => {
      setStepIndex((i) => Math.min(i + 1, STEPS.length - 1))
    }, STEP_DURATION_MS)
    return () => clearTimeout(timer)
  }, [stepIndex])

  // Elapsed-seconds counter while "Processing"
  useEffect(() => {
    if (stepIndex !== STEPS.length - 1) return
    const interval = setInterval(() => setElapsedSeconds((s) => s + 1), 1000)
    return () => clearInterval(interval)
  }, [stepIndex])

  const isProcessing = stepIndex === STEPS.length - 1
  const progressPct = ((stepIndex + 1) / STEPS.length) * 100

  const updateLayer = (key: keyof LayerState, value: boolean) => {
    log(`layer toggle: ${key} -> ${value ? 'ON' : 'OFF'}`)
    setLayers((prev) => ({ ...prev, [key]: value }))
  }

  const handleCompleteOrder = () => {
    log('navigate: Complete Order -> /confirmation')
    navigate('/confirmation')
  }

  return (
    <div className="page checkout-page">
      <SettingsDrawer layers={layers} onChange={updateLayer} />

      <header className="checkout-header">
        <Link to="/" className="back-link">
          &larr; Home
        </Link>
        <h1>Checkout</h1>
      </header>

      <div className="progress-bar-track">
        <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <p className="step-counter">
        Step {stepIndex + 1} of {STEPS.length}: <strong>{STEPS[stepIndex]}</strong>
      </p>

      {isProcessing && (
        <div className="processing-indicator">
          <span className="pulsing-badge">Processing payment&hellip;</span>
          <span className="elapsed">{elapsedSeconds}s elapsed</span>
        </div>
      )}

      <p className="hint">
        The step counter, processing badge, and progress bar above are plain component state —
        nothing is persisted. Reload or unmount this page and it resets to Step 1, which is the
        &ldquo;lost progress&rdquo; problem this demo is about.
      </p>

      <button type="button" className="complete-order-btn" onClick={handleCompleteOrder}>
        Complete Order
      </button>

      {blocker.state === 'blocked' && (
        <div className="blocker-overlay" role="dialog" aria-modal="true">
          <div className="blocker-dialog">
            <p>Leave checkout? Your in-progress order will be lost.</p>
            <div className="blocker-actions">
              <button
                type="button"
                onClick={() => {
                  log('useBlocker: user chose Stay (blocker.reset)')
                  blocker.reset()
                }}
              >
                Stay
              </button>
              <button
                type="button"
                onClick={() => {
                  log('useBlocker: user chose Leave (blocker.proceed)')
                  blocker.proceed()
                }}
              >
                Leave
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
