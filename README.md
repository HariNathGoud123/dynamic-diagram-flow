# Dynamic Diagram Flow

This project is a responsive React application that renders dynamic diagrams using React Flow. It accepts metadata (nodes and edges) and allows adding/editing/removing nodes and edges. State is persisted to localStorage.

## Setup

1. npm install
2. npm start

Open http://localhost:3000

## Architecture

- src/context/DiagramContext.js - centralised state (nodes, edges) and actions
- src/components/Diagram.js - React Flow rendering
- src/components/Sidebar.js - UI for add/edit/remove
- src/metadata.json - sample metadata

## Notes

- The app uses React Flow 11+ and React 18+.
- State is persisted to localStorage under `diagram_state`.
