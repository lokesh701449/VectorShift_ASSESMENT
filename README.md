# VectorShift Flow — Visual Workflow Builder with DAG Validation

A modern visual pipeline builder developed using React Flow and FastAPI. This project provides a scalable node-based workflow editor where users can create, connect, and validate directed graph pipelines through an interactive drag-and-drop interface.

---

# Project Overview

This project is a visual workflow system that enables users to:

* Build workflows visually using draggable nodes
* Connect nodes through dynamic handles
* Configure node behavior interactively
* Validate pipeline graph integrity using backend cycle detection

The application includes:

* A React + React Flow frontend for workflow construction
* A FastAPI backend for graph validation and DAG analysis
* Dynamic node rendering with reusable abstractions
* Real-time variable parsing and handle generation

---

# Features Implemented

## Reusable Node Abstraction

Created a reusable `BaseNode` component to eliminate duplicated node logic and standardize:

* Layout structure
* Styling
* Handle rendering
* Node headers
* Input/output configuration

This significantly improves scalability and maintainability when creating future node types.

---

## Additional Custom Nodes

Implemented five additional nodes using the shared abstraction:

* API Request Node
* Database Query Node
* Condition Node
* JSON Parser Node
* Prompt Template Node

Each node demonstrates the flexibility of the reusable node architecture.

---

## Dynamic Text Node Logic

The Text node supports:

* Automatic node resizing based on content
* Dynamic variable parsing using regex
* Real-time handle generation

Variables written using:

```text
{{variable_name}}
```

automatically create corresponding input handles on the left side of the node.

---

## Premium Dark UI

Designed a modern dark-themed interface with:

* Responsive workflow canvas
* Custom node styling
* Unified design system
* Improved spacing and typography
* Custom verification modal
* Styled React Flow controls

---

## Backend DAG Validation

Implemented backend graph validation using FastAPI.

The `/pipelines/parse` endpoint:

* Calculates node count
* Calculates edge count
* Detects graph cycles
* Verifies whether the pipeline forms a Directed Acyclic Graph (DAG)

---

# DAG Validation Algorithm

The backend uses a DFS-based graph traversal algorithm with 3-state node tracking.

## Node States

* `0` → Unvisited
* `1` → Visiting
* `2` → Fully Processed

A transition to a node already marked as `Visiting` indicates a back-edge and therefore a cycle.

This allows cycle detection to execute efficiently in:

```text
O(V + E)
```

time complexity.

---

# Tech Stack

## Frontend

* React
* React Flow
* Zustand
* Vanilla CSS

## Backend

* Python
* FastAPI
* Uvicorn
* Pydantic

---

# Setup Instructions

## Backend

```bash
cd backend

python3 -m venv venv
source venv/bin/activate

pip install fastapi uvicorn

uvicorn main:app --reload
```

Backend runs on:

```text
http://localhost:8000
```

---

## Frontend

```bash
cd frontend

npm install
npm start
```

Frontend runs on:

```text
http://localhost:3000
```

---

# Folder Structure

```text
backend/
├── main.py

frontend/
├── src/
│   ├── nodes/
│   │   ├── baseNode.js
│   │   ├── textNode.js
│   │   ├── apiNode.js
│   │   ├── databaseNode.js
│   │   ├── conditionNode.js
│   │   ├── jsonNode.js
│   │   └── promptNode.js
│   │
│   ├── toolbar.js
│   ├── ui.js
│   ├── submit.js
│   └── index.css
```

---

# Architectural Decisions

## BaseNode Abstraction

A shared abstraction layer was introduced to minimize duplicated code and improve scalability.

## Zustand State Management

Used Zustand for lightweight and performant workflow state management.

## Dynamic Handle Rendering

Text node handles are generated dynamically using regex parsing and React state updates.

## Vanilla CSS Design System

Used semantic CSS variables instead of heavy UI frameworks to keep the project lightweight and maintainable.

---

# Future Improvements

* Automatic graph layouts using Dagre or ELK.js
* Workflow persistence using databases
* Node execution engine
* Handle type validation
* Multi-user collaboration
* Pipeline export/import functionality
