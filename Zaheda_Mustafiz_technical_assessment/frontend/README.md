🚀 Project Overview
A modern, drag-and-drop pipeline builder application built with React and FastAPI, featuring real-time DAG validation, dynamic node resizing, and an intuitive user interface inspired by VectorShift's design language.

✨ Key Features
9 Custom Node Types - Input, Output, Text, LLM, Filter, Transform, Merge, Conditional, and API nodes
Dynamic Text Variables - Automatic handle generation for {{variable}} syntax
Real-time DAG Validation - Instant cycle detection using Kahn's algorithm
Manual Node Resizing - Resize any node with visual handles
Modern UI/UX - Smooth animations, gradient themes, and responsive design
State Management - Efficient global state with Zustand
Full Backend Integration - FastAPI backend with comprehensive pipeline analysis
🛠️ Tech Stack
Frontend
React 18 - UI library
ReactFlow - Node-based editor framework
Zustand - State management
Tailwind CSS - Styling and animations
JavaScript ES6+ - Modern JavaScript features
Backend
FastAPI - Python web framework
Pydantic - Data validation
Python 3.8+ - Backend language
📋 Prerequisites
Node.js (v14 or higher)
Python (v3.8 or higher)
npm or yarn
pip
🚀 Quick Start
1. Clone the Repository
Bash

git clone [repository-url]
cd vectorshift-assessment
2. Frontend Setup
Bash

# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start
The frontend will be available at http://localhost:3000

3. Backend Setup
Windows:

Bash

# Navigate to backend
cd backend

# Create virtual environment
python -m venv myenv

# Activate virtual environment
myenv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start FastAPI server
uvicorn main:app --reload
macOS/Linux:

Bash

# Navigate to backend
cd backend

# Create virtual environment
python -m venv myenv

# Activate virtual environment
source myenv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start FastAPI server
uvicorn main:app --reload
The API will be available at http://localhost:8000

📁 Project Structure


vectorshift-assessment/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── NodeWrapper.jsx      # Reusable node wrapper
│   │   │   └── ResponseModal.jsx    # Results modal
│   │   ├── nodes/
│   │   │   ├── inputNode.js        # Input node
│   │   │   ├── outputNode.js       # Output node
│   │   │   ├── textNode.js         # Text node with variables
│   │   │   ├── llmNode.js          # LLM node
│   │   │   ├── filterNode.js       # Filter node
│   │   │   ├── transformNode.js    # Transform node
│   │   │   ├── mergeNode.js        # Merge node
│   │   │   ├── conditionalNode.js  # Conditional node
│   │   │   └── apiNode.js          # API node
│   │   ├── App.js                  # Main app component
│   │   ├── store.js                # Zustand store
│   │   ├── toolbar.js              # Node sidebar
│   │   ├── ui.js                   # ReactFlow canvas
│   │   ├── submit.js               # Submit button
│   │   └── index.css               # Global styles
│   └── package.json
│
└── backend/
    ├── main.py                     # FastAPI application
    └── requirements.txt            # Python dependencies

🎮 Usage Guide
Creating a Pipeline
Add Nodes

Drag nodes from the left sidebar onto the canvas
Each node type has unique functionality
Connect Nodes

Drag from output handles (bottom/right) to input handles (top/left)
Connections represent data flow
Configure Nodes

Click on a node to select it
Input fields and dropdowns allow configuration
Text nodes support {{variable}} syntax
Resize Nodes

Select a node to see resize handles
Drag corners or edges to resize
Delete Nodes

Hover over a selected node
Click the X button in the header
Validate Pipeline

Click "Run Pipeline" to validate
Modal shows node count, edge count, and DAG status
Text Node Variables
The Text node supports dynamic variables:



Hello {{name}}, your score is {{score}}!
This automatically creates input handles for name and score.

Node Types
Node	Purpose	Inputs	Outputs
Input	Data entry point	0	1
Output	Data exit point	1	0
Text	Text processing with variables	Dynamic	1
LLM	AI model selection	1	1
Filter	Conditional filtering	1	2 (true/false)
Transform	Data transformation	1	1
Merge	Combine inputs	2	1
Conditional	Logic branching	1	2 (true/false)
API	External API calls	1	1
🧪 Testing
Basic Tests
Empty Pipeline

Click "Run Pipeline" without nodes
Should show alert
Single Node

Add one node and run
Should show warning
Valid Pipeline

Create: Input → Text → Output
Should show "Valid DAG"
Cycle Detection

Create: A → B → C → A
Should show "Cycle Detected"
API Endpoints
GET / - Health check
POST /pipelines/parse - Validate pipeline
GET /health - Service status
🎨 Design Decisions
Component Architecture

Reusable NodeWrapper for consistency
Separate node components for modularity
Centralized state management
User Experience

Smooth animations (300ms transitions)
Visual feedback for all interactions
Clear error messages
Intuitive drag-and-drop
Performance

React.memo for component optimization
useCallback for event handlers
Debounced text node resizing
Efficient state updates
Code Quality

Clean, readable code structure
Comprehensive error handling
Consistent naming conventions
Detailed comments

🐛 Troubleshooting
Frontend Issues
Nodes not dragging:

Ensure you're dragging from the sidebar
Check browser console for errors
Connections not working:

Drag from output (source) to input (target)
Ensure nodes are compatible
Backend Issues
CORS errors:

Ensure backend is running on port 8000
Check CORS middleware configuration
Module not found:

Activate virtual environment
Run pip install -r requirements.txt
📝 Assessment Requirements Met
✅ Part 1: Node Abstraction

Created reusable NodeWrapper component
Implemented 5 additional node types
Demonstrated abstraction flexibility
✅ Part 2: Styling

VectorShift-inspired design
Tailwind CSS implementation
Smooth animations and transitions
✅ Part 3: Text Node Logic

Dynamic height/width resizing
Variable handle generation
Real-time updates
✅ Part 4: Backend Integration

Pipeline submission to /pipelines/parse
DAG validation with Kahn's algorithm
User-friendly result modal


🚀 Future Enhancements
Node templates/presets
Undo/redo functionality
Pipeline save/load
Collaborative editing
Export to code
Node search functionality
Keyboard shortcuts
Dark mode
👨‍💻 Author
Zaheda Mustafiz

Email:mustafiz1127@gmail.com
LinkedIn: [Your LinkedIn]
GitHub: [Your GitHub]