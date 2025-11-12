import React from 'react'
import Diagram from './components/Diagram'
import Sidebar from './components/Sidebar'
import './App.css'
function App() {
  return (
    <div className="app-root">
      <Sidebar />
      <Diagram />
    </div>
  )
}
export default App
