import React from 'react'
import ReactFlow, { Background, Controls, ReactFlowProvider } from 'reactflow'
import 'reactflow/dist/style.css'
import { useDiagram } from '../context/DiagramContext'
function Diagram() {
  const { nodes, edges, setNodes, setEdges } = useDiagram()
  const onConnect = (params) => {
    const id = `e${Date.now()}`
    setEdges((eds) => [...eds, { id, source: params.source, target: params.target, type: 'smoothstep' }])
  }
  const onNodesChange = (changes) => {
    setNodes((nds) => {
      const map = new Map(nds.map((n) => [n.id, n]))
      changes.forEach((c) => {
        if (c.type === 'remove') map.delete(c.id)
        else if (c.position) {
          const n = map.get(c.id) || { id: c.id, data: { label: c.id } }
          map.set(c.id, { ...n, position: c.position })
        }
      })
      return Array.from(map.values())
    })
  }
  const onEdgesChange = (changes) => {
    setEdges((eds) => {
      let result = eds.slice()
      changes.forEach((c) => {
        if (c.type === 'remove') result = result.filter((e) => e.id !== c.id)
      })
      return result
    })
  }
  return (
    <div className="diagram">
      <ReactFlowProvider>
        <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect} fitView>
          <Background />
          <Controls />
        </ReactFlow>
      </ReactFlowProvider>
    </div>
  )
}
export default Diagram
