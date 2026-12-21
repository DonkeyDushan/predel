import '@fontsource-variable/bricolage-grotesque'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { t } from './i18n/t'
import './styles.css'

const rootElement = document.getElementById('root')

if (!rootElement) throw new Error('Missing #root element')

document.title = t('appName')

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
