import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import Dashboard from './pages/Dashboard'

function App() {
  return <Dashboard />
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
