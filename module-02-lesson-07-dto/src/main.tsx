import { createRoot } from 'react-dom/client'
import App from '@/app/App'
import '@/app/styles/index.css'
import { StrictMode } from 'react'
import './app/utils/toCourse.check'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
