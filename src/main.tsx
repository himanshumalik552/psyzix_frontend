import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from '@mui/material'
import baseTheme from './themes/baseTheme.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <ThemeProvider theme={baseTheme}>
            <Suspense fallback={null}>
                <App />
            </Suspense>
        </ThemeProvider >
  </StrictMode>,
)
