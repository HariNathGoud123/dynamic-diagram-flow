import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { DiagramProvider } from './context/DiagramContext'
import './index.css'
const root = createRoot(document.getElementById('root'))
root.render(
  <DiagramProvider>
    <App />
  </DiagramProvider>
)
