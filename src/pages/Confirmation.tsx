import { Link } from 'react-router-dom'
import { useRouteLog } from '../hooks/useRouteLog'

export function Confirmation() {
  useRouteLog('Confirmation')

  return (
    <div className="page confirmation-page">
      <h1>Order Confirmed</h1>
      <p>
        This route is reached only via the explicit &ldquo;Complete Order&rdquo; button on the
        checkout page — it is intentionally not covered by any of the navigation guards.
      </p>
      <Link to="/">Back to Home</Link>
    </div>
  )
}
