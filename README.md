# VectorShift Workflow Builder

A modern, high-fidelity visual pipeline builder constructed using React Flow and FastAPI. This project provides a modular workspace for designing, expanding, and validating directed acyclic graph (DAG) pipelines, styled with a premium dark theme.

---

## 1. Project Overview
This project is a visual workflow builder that allows users to assemble pipelines by dragging nodes from a menu, connecting them on a canvas, and verifying the graph's integrity. It contains:
* A React-based drag-and-drop workflow canvas.
* A Python FastAPI validation server checking nodes, edges, and cycle detection.

## 2. Features Implemented
* **Node Abstraction**: Standardized base component structure reducing duplicate code by over 75%.
* **5 Custom Nodes Added**: Added API Request, Database Query, Condition, JSON Parser, and Prompt Template nodes.
* **Dynamic Sizing**: Automatically resizes nodes based on text length to prevent overflow.
* **Dynamic Variable Handles**: Extracts variables enclosed in `{{ variable }}` inside the Text node on the fly to dynamically inject connection handles.
* **Premium Dark Styling**: Refactored the look-and-feel using slate dark palettes, unified button controls, responsive flex sizing, and customized React Flow UI components.
* **Verification Dialog**: Replaced browser window alerts with a custom, high-fidelity modal detailing node metrics and cycle detection states.
* **DAG validation**: Robust DFS-based graph validation for cycle detection in the backend.

## 3. BaseNode Abstraction
The `BaseNode` component ([baseNode.js](frontend/src/nodes/baseNode.js)) abstracts layout, headers, handles, and basic styles. It accepts inputs and outputs as simple config arrays:
```javascript
<BaseNode
  id={id}
  label="Custom Node"
  inputs={[{ id: 'input_name' }]}
  outputs={[{ id: 'output_name' }]}
>
  {/* Custom Body Elements */}
</BaseNode>
```
CSS variables mapping `--node-accent-color` based on the node's type ensure automatic color-coding of headers, badges, and connectable handles.

## 4. Dynamic Variable Handles
Inside the Text Node ([textNode.js](frontend/src/nodes/textNode.js)), a regex matches double curly brackets `{{ ... }}`. It maps unique valid JavaScript identifiers to target handles on the left-side of the node, automatically updating state and rendering new connection handles in real time.

## 5. DAG Validation
The backend parse endpoint (`/pipelines/parse` in [main.py](backend/main.py)) implements a **three-state depth-first search (DFS) coloring algorithm**:
* **0 (White)**: Unvisited.
* **1 (Gray)**: Visiting (currently on the recursion stack). Finding a transition to a gray node indicates a back-edge (cycle detected).
* **2 (Black)**: Fully processed.
This ensures cycle validation finishes in linear time $\mathcal{O}(V + E)$.

## 6. Tech Stack
* **Frontend**: React, React Flow, Zustand (state management), Vanilla CSS.
* **Backend**: Python, FastAPI, Uvicorn, Pydantic.

## 7. Setup & Run Instructions

### Prerequisites
* Node.js (v16+)
* Python 3.8+

### Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt  # If requirements.txt is provided, otherwise fastapi uvicorn
uvicorn main:app --port 8000 --reload
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```
The app will run locally at `http://localhost:3000`.

## 8. Folder Structure
```text
├── backend/
│   ├── main.py              # FastAPI application & DAG validation logic
│   └── venv/                # Virtual environment
└── frontend/
    ├── public/              # Static public assets
    └── src/
        ├── nodes/           # Reusable nodes built on BaseNode
        │   ├── baseNode.js
        │   ├── textNode.js
        │   └── ... (other nodes)
        ├── App.js           # Layout wrapper & Navbar shell
        ├── toolbar.js       # Toolbar node registry
        ├── ui.js            # React Flow canvas area
        ├── submit.js        # Submit trigger & verification modal
        └── index.css        # Unified dark theme design system
```

## 9. Architectural Decisions
* **Zustand for State**: Extremely lightweight, fast store management for React Flow graph updates.
* **Vanilla CSS Variables**: Avoided heavy component utility systems (like Tailwind) or build dependencies by declaring semantic CSS color tokens in a single stylesheet.
* **Dynamic Sizing**: Calculated in vanilla JS inside TextNode to maintain standard text box inputs without relying on external canvas resize observer libraries.

## 10. Future Improvements
* **Zoom to Node / Auto-Layout**: Integrate ElkJS or Dagre for automatic node layouts.
* **State Persistence**: Save graphs in local storage or remote database endpoints.
* **Handle Types Validation**: Enforce typing constraints so database connection handles cannot connect directly to string outputs.
