from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from collections import defaultdict, deque

app = FastAPI()

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class NodePosition(BaseModel):
    x: float
    y: float

class Node(BaseModel):
    id: str
    type: str
    position: NodePosition
    data: Dict[str, Any]

class Edge(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: Optional[str] = None
    targetHandle: Optional[str] = None

class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

# NEW: Corrected DAG validation with Kahn's algorithm
@app.post('/pipelines/parse', response_model=PipelineResponse)
def parse_pipeline(pipeline: Pipeline):
    """
    Parse pipeline and check if it forms a Directed Acyclic Graph (DAG)
    using Kahn's algorithm for topological sorting
    """
    try:
        num_nodes = len(pipeline.nodes)
        num_edges = len(pipeline.edges)
        
        # Handle empty pipeline
        if num_nodes == 0:
            return PipelineResponse(
                num_nodes=0,
                num_edges=0,
                is_dag=True  # Empty graph is technically a DAG
            )
        
        # Build adjacency list and calculate in-degrees
        adj_list = defaultdict(list)
        in_degree = defaultdict(int)
        node_ids = {node.id for node in pipeline.nodes}
        
        # Initialize in-degree for all nodes
        for node in pipeline.nodes:
            in_degree[node.id] = 0
        
        # Build graph from edges
        for edge in pipeline.edges:
            # Validate edge references existing nodes
            if edge.source not in node_ids:
                print(f"Warning: Edge source '{edge.source}' not found in nodes")
                continue
            if edge.target not in node_ids:
                print(f"Warning: Edge target '{edge.target}' not found in nodes")
                continue
                
            adj_list[edge.source].append(edge.target)
            in_degree[edge.target] += 1
        
        # NEW: Kahn's algorithm implementation
        queue = deque()
        
        # Find all nodes with in-degree 0 (no incoming edges)
        for node_id in node_ids:
            if in_degree[node_id] == 0:
                queue.append(node_id)
        
        processed_count = 0
        topological_order = []
        
        # Process nodes in topological order
        while queue:
            current = queue.popleft()
            processed_count += 1
            topological_order.append(current)
            
            # Process all neighbors (outgoing edges)
            for neighbor in adj_list[current]:
                in_degree[neighbor] -= 1
                if in_degree[neighbor] == 0:
                    queue.append(neighbor)
        
        # NEW: Correctly determine if graph is a DAG
        # If we processed all nodes, there are no cycles
        is_dag = processed_count == num_nodes
        
        # Debug logging
        print(f"Pipeline analysis complete:")
        print(f"  - Total nodes: {num_nodes}")
        print(f"  - Total edges: {num_edges}")
        print(f"  - Processed nodes: {processed_count}")
        print(f"  - Is DAG: {is_dag}")
        
        if not is_dag:
            # Find nodes that weren't processed (part of cycles)
            unprocessed = [node_id for node_id in node_ids if in_degree[node_id] > 0]
            print(f"  - Nodes in cycle: {unprocessed}")
        
        return PipelineResponse(
            num_nodes=num_nodes,
            num_edges=num_edges,
            is_dag=is_dag  # NEW: Return actual DAG check result
        )
        
    except Exception as e:
        print(f"Error processing pipeline: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing pipeline: {str(e)}")

@app.get('/health')
def health_check():
    return {"status": "healthy", "service": "pipeline-parser"}