import React, { createContext, useContext, useEffect, useState } from 'react'
import metadata from '../metadata.json'
const DiagramContext = createContext(null)
export function DiagramProvider({ children }) {
  const [nodes, setNodes] = useState([])
  const [edges, setEdges] = useState([])
  useEffect(() => {
    const saved = localStorage.getItem('diagram_state')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setNodes(parsed.nodes || metadata.nodes)
        setEdges(parsed.edges || metadata.edges)
      } catch (e) {
        setNodes(metadata.nodes)
        setEdges(metadata.edges)
      }
    } else {
      setNodes(metadata.nodes)
      setEdges(metadata.edges)
    }
  }, [])
  useEffect(() => {
    const payload = { nodes, edges }
    localStorage.setItem('diagram_state', JSON.stringify(payload))
  }, [nodes, edges])
  const addNode = (label) => {
    const id = String(Date.now())
    const newNode = { id, type: 'default', position: { x: 50, y: 50 }, data: { label: label || `Node ${nodes.length + 1}` } }
    setNodes((nds) => [...nds, newNode])
  }
  const addEdge = (source, target) => {
    const id = `e${Date.now()}`
    const newEdge = { id, source, target, type: 'smoothstep' }
    setEdges((eds) => [...eds, newEdge])
  }
  const updateNodeLabel = (id, label) => {
    setNodes((nds) => nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, label } } : n)))
  }
  const removeNode = (id) => {
    setNodes((nds) => nds.filter((n) => n.id !== id))
    setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id))
  }
  const removeEdge = (id) => {
    setEdges((eds) => eds.filter((e) => e.id !== id))
  }
  const value = { nodes, edges, setNodes, setEdges, addNode, addEdge, updateNodeLabel, removeNode, removeEdge }
  return <DiagramContext.Provider value={value}>{children}</DiagramContext.Provider>
}
export function useDiagram() {
  const ctx = useContext(DiagramContext)
  if (!ctx) throw new Error('useDiagram must be used within DiagramProvider')
  return ctx
}
