import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './wildroam/index.css'
import './wildroam/pages.css'
import './wildroam/visual-fixes.css'
import './wildroam/admin.css'
import './wildroam/readability-motion.css'
import App from './App.tsx'
import { initializeRouting } from './wildroam/routing'

initializeRouting()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
