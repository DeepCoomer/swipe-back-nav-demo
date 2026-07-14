import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { DebugLogProvider } from './context/DebugLogContext'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Checkout } from './pages/Checkout'
import { Confirmation } from './pages/Confirmation'
import './index.css'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/checkout', element: <Checkout /> },
      { path: '/confirmation', element: <Confirmation /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DebugLogProvider>
      <RouterProvider router={router} />
    </DebugLogProvider>
  </StrictMode>,
)
