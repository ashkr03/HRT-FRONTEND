import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import RouteManager from './RouteManager.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouteManager />
  </StrictMode>,
)
