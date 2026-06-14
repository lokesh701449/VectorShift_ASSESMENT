from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI()

# Setup CORS to allow the React frontend to communicate with this service
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Node(BaseModel):
    id: str

class Edge(BaseModel):
    source: str
    target: str

class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: Pipeline):
    try:
        num_nodes = len(pipeline.nodes)
        num_edges = len(pipeline.edges)
        
        # 4. DFS Cycle Detection (3-state coloring: 0=unvisited, 1=visiting, 2=visited)
        states = {node.id: 0 for node in pipeline.nodes}
        adj = {node.id: [] for node in pipeline.nodes}
        
        # Build adjacency list
        for edge in pipeline.edges:
            # Safely check if source and target nodes exist in the pipeline
            if edge.source in adj and edge.target in adj:
                adj[edge.source].append(edge.target)
            else:
                # Handle references to non-existent nodes
                raise ValueError(f"Edge references invalid node ID: {edge.source} -> {edge.target}")

        def has_cycle(u: str) -> bool:
            states[u] = 1  # Mark as visiting (currently on recursion stack)
            for v in adj[u]:
                if states[v] == 1:
                    return True  # Found back-edge to visiting ancestor (cycle!)
                elif states[v] == 0:
                    if has_cycle(v):
                        return True
            states[u] = 2  # Mark as fully visited
            return False

        is_dag = True
        for node in pipeline.nodes:
            if states[node.id] == 0:
                if has_cycle(node.id):
                    is_dag = False
                    break

        return {
            "num_nodes": num_nodes,
            "num_edges": num_edges,
            "is_dag": is_dag
        }
    except ValueError as val_err:
        raise HTTPException(status_code=400, detail=str(val_err))
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Internal graph validation error: {str(exc)}")
