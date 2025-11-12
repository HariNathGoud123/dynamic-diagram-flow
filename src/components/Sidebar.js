import React, { useState } from 'react'
import { useDiagram } from '../context/DiagramContext'
function Sidebar() {
  const { nodes, edges, addNode, addEdge, updateNodeLabel, removeNode, removeEdge } = useDiagram()
  const [label, setLabel] = useState('')
  const [source, setSource] = useState('')
  const [target, setTarget] = useState('')
  const [editId, setEditId] = useState('')
  const [editLabel, setEditLabel] = useState('')
  return (
    <aside className="sidebar">
      <div className="panel">
        <h3>Add node</h3>
        <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="label" />
        <button onClick={() => { addNode(label); setLabel('') }}>Add</button>
      </div>
      <div className="panel">
        <h3>Connect nodes</h3>
        <select value={source} onChange={(e) => setSource(e.target.value)}>
          <option value="">select source</option>
          {nodes.map((n) => <option key={n.id} value={n.id}>{n.data?.label || n.id}</option>)}
        </select>
        <select value={target} onChange={(e) => setTarget(e.target.value)}>
          <option value="">select target</option>
          {nodes.map((n) => <option key={n.id} value={n.id}>{n.data?.label || n.id}</option>)}
        </select>
        <button onClick={() => { if (source && target) { addEdge(source, target); setSource(''); setTarget('') } }}>Connect</button>
      </div>
      <div className="panel">
        <h3>Edit node label</h3>
        <select value={editId} onChange={(e) => { setEditId(e.target.value); const found = nodes.find((n) => n.id === e.target.value); setEditLabel(found?.data?.label || '') }}>
          <option value="">select node</option>
          {nodes.map((n) => <option key={n.id} value={n.id}>{n.data?.label || n.id}</option>)}
        </select>
        <input value={editLabel} onChange={(e) => setEditLabel(e.target.value)} placeholder="new label" />
        <button onClick={() => { if (editId) { updateNodeLabel(editId, editLabel); setEditId(''); setEditLabel('') } }}>Update</button>
      </div>
      <div className="panel">
        <h3>Remove</h3>
        <div className="row">
          <select onChange={(e) => removeNode(e.target.value)}>
            <option value="">remove node</option>
            {nodes.map((n) => <option key={n.id} value={n.id}>{n.data?.label || n.id}</option>)}
          </select>
        </div>
        <div className="row">
          <select onChange={(e) => removeEdge(e.target.value)}>
            <option value="">remove edge</option>
            {edges.map((e) => <option key={e.id} value={e.id}>{e.id}</option>)}
          </select>
        </div>
      </div>
    </aside>
  )
}
export default Sidebar
