import { Link } from 'react-router-dom'
import { useRouteLog } from '../hooks/useRouteLog'

export function Home() {
  useRouteLog('Home')

  return (
    <div className="page home-page">
      <h1>Swipe-Back Navigation Demo</h1>
      <p>
        This app reproduces the touchscreen &ldquo;edge-swipe triggers browser back&rdquo; problem
        during an in-progress checkout flow, and lets you test each defense layer independently.
      </p>
      <p>
        Start the checkout flow below, then try an edge swipe (or your device&rsquo;s back
        gesture) while it&rsquo;s in progress. Open the settings drawer on the checkout page to
        toggle each defense layer on/off and see what actually stops the swipe on your hardware.
      </p>
      <Link to="/checkout" className="start-checkout-btn">
        Start Checkout
      </Link>
    </div>
  )
}
