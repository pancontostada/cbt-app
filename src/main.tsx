import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/grandstander/latin-500.css'
import '@fontsource/grandstander/latin-800.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
