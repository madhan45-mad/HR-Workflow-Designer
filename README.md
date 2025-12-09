# HR Workflow Designer

A visual, drag-and-drop workflow automation tool for designing and testing HR processes. Built with React, TypeScript, and React Flow for modern web applications.

## 📋 Project Overview

HR Workflow Designer allows HR professionals and system administrators to:
- Design complex workflows visually without coding
- Configure different node types (start, task, approval, automated, end)
- Validate workflows for connectivity and completeness
- Test workflows with simulation mode
- Export/import workflows as JSON
- Real-time error detection with visual indicators

## 🏗️ Architecture

### Frontend (React + TypeScript)
```
client/src/
├── pages/
│   └── WorkflowDesigner.tsx         # Main page component
├── components/
│   └── workflow/
│       ├── WorkflowCanvas.tsx       # React Flow canvas with drag-drop
│       ├── TopBar.tsx               # Header with controls
│       ├── NodePalette.tsx          # Draggable node palette sidebar
│       ├── NodeConfigPanel.tsx      # Right sidebar for node editing
│       ├── TestingPanel.tsx         # Workflow simulation panel
│       └── nodes/                   # Node type implementations
│           ├── StartNode.tsx
│           ├── TaskNode.tsx
│           ├── ApprovalNode.tsx
│           ├── AutomatedNode.tsx
│           └── EndNode.tsx
├── lib/
│   ├── workflow-types.ts            # Type definitions (shared with backend)
│   ├── validation.ts                # Workflow validation logic
│   └── mock-api.ts                  # API client using TanStack Query
└── App.tsx                          # Main application component
```

### Backend (Express + Node.js)
```
server/
├── index.ts                         # Express server setup
├── routes.ts                        # API endpoints
├── simulation.ts                    # Workflow simulation & validation
├── storage.ts                       # In-memory data storage
└── github-push.ts                   # GitHub integration for code export
```

### Shared
```
shared/
└── schema.ts                        # Zod schemas for type safety
```

### Design System
```
client/src/
├── index.css                        # CSS variables and theming
└── components/ui/                   # shadcn/ui components
    ├── button.tsx
    ├── form.tsx
    ├── select.tsx
    ├── sidebar.tsx
    └── ... (20+ other components)
```

## 🎨 Core Components

### Node Types
Each node type has specific properties and visual styling:

1. **Start Node** (Emerald)
   - Entry point for workflows
   - Requires outgoing connection
   - Metadata support for workflow triggers

2. **Task Node** (Blue)
   - Human task assignment
   - Title, description, assignee, due date
   - Custom fields for additional data

3. **Approval Node** (Amber)
   - Approval gates in workflows
   - Configurable approver role
   - Auto-approval threshold percentage

4. **Automated Node** (Purple)
   - System-triggered actions
   - Integrates with 6+ action types (email, Slack, HRIS, etc.)
   - Parameter configuration for actions

5. **End Node** (Rose)
   - Workflow completion point
   - Optional summary display
   - End message configuration

### State Management
- **React Hooks** for component state
- **TanStack Query v5** for server communication
- **React Flow** for node/edge state management
- **Wouter** for routing

## 🚀 How to Run

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation & Setup

1. **Clone the repository**
   ```bash
   tar -xzf hr-workflow-designer.tar.gz
   cd hr-workflow-designer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5000`

4. **Build for production**
   ```bash
   npm run build
   npm start
   ```

### Available Scripts
- `npm run dev` - Start development server (Express + Vite)
- `npm run build` - Build for production
- `npm start` - Run production server
- `npm run check` - Type check with TypeScript
- `npm run db:push` - Push database migrations (if using database)

## 🎯 Design Decisions

### 1. **React Flow for Canvas**
- **Why**: Industry-standard for node-based UIs, handles complex graph operations
- **Trade-offs**: Larger bundle size vs. rich drag-drop functionality
- **Implementation**: Custom node components for each workflow type

### 2. **In-Memory Storage (MemStore)**
- **Why**: Simplicity for MVP, no database setup required
- **Trade-offs**: Data loss on server restart vs. instant performance
- **Future**: Can migrate to PostgreSQL/Drizzle ORM with minimal changes

### 3. **Client-Heavy Architecture**
- **Frontend**: 95% of UI logic, validation, simulation preview
- **Backend**: 5% data persistence, webhook integration, GitHub export
- **Rationale**: Better UX with immediate feedback, reduced server load

### 4. **Zod for Type Safety**
- **Why**: Type validation at runtime for API requests
- **Benefits**: Catch invalid data before processing, TypeScript compile-time checking
- **Usage**: All API requests validated with Zod schemas

### 5. **Shadcn/UI Component Library**
- **Why**: Pre-built, accessible, customizable components
- **Benefits**: Consistent design, built-in dark mode, professional appearance
- **Usage**: 25+ components (buttons, forms, sidebars, dialogs, etc.)

### 6. **Validation Strategy**
- **Real-time**: Visual indicators (red borders, alert icons) on invalid nodes
- **Node-level errors**: Start/end nodes required, proper connections
- **Workflow-level errors**: Cycle detection, connectivity validation
- **User-friendly**: Error messages displayed in tooltips and panels

### 7. **Dark Mode Support**
- **Implementation**: CSS variables + Tailwind dark class toggling
- **User Preference**: localStorage persistence
- **Color Variables**: H S% L% format for better maintainability

### 8. **GitHub Integration**
- **Why**: Easy code export without git CLI
- **Implementation**: Octokit REST API with Replit connector
- **Endpoint**: `POST /api/push-github` for automated pushes

## ✅ What Was Completed

### Core Features
- ✅ **Node-Based Canvas**: Drag-drop node creation with React Flow
- ✅ **5 Node Types**: Start, Task, Approval, Automated, End with unique properties
- ✅ **Dynamic Forms**: NodeConfigPanel with form fields specific to each node type
- ✅ **Edge Connections**: Connect nodes with visual handles
- ✅ **Workflow Validation**: Real-time error detection and visual indicators
- ✅ **Error States**: Red borders, alert icons on nodes with issues
- ✅ **Simulation Mode**: Preview workflow execution with step-by-step simulation
- ✅ **JSON Export/Import**: Save and load workflows
- ✅ **Dark Mode**: Full dark/light theme support with persistence
- ✅ **Responsive Design**: Works on desktop and tablet

### UI/UX Features
- ✅ **Workflow Naming**: Edit workflow name in top bar
- ✅ **Node Selection**: Click to select, config panel updates
- ✅ **Node Deletion**: Right-click or delete button removes nodes
- ✅ **Canvas Controls**: Zoom, pan, fit-to-view, minimap
- ✅ **Toast Notifications**: Feedback for user actions
- ✅ **Professional Typography**: Inter/JetBrains Mono fonts
- ✅ **Color-Coded Nodes**: Visual distinction between node types
- ✅ **Node Metadata**: Display node status, assignee, dates inline

### Technical Implementation
- ✅ **Type-Safe**: Full TypeScript coverage
- ✅ **API Integration**: Express backend with REST endpoints
- ✅ **Client Query**: TanStack Query for server communication
- ✅ **Validation**: Zod schemas for runtime type checking
- ✅ **GitHub Integration**: Automated code export via GitHub API
- ✅ **Test IDs**: All interactive elements have unique test identifiers
- ✅ **Code Quality**: ESM modules, proper error handling

## 🚀 What Would Be Added With More Time

### High Priority (1-2 weeks)
1. **Database Persistence**
   - Migrate from MemStore to PostgreSQL + Drizzle ORM
   - User workflows saved and retrievable
   - Workflow versioning and audit trail

2. **Authentication**
   - Replit Auth integration (Google, GitHub login)
   - User-specific workflows
   - Role-based access control (admin, manager, viewer)

3. **Workflow Templates**
   - Pre-built workflow templates (onboarding, offboarding, promotion)
   - Template library with categorization
   - Clone and customize templates

4. **Advanced Simulation**
   - User interaction prompts during simulation
   - Decision branching (if/then nodes)
   - Parallel task execution visualization
   - Conditional routing based on task outcomes

### Medium Priority (2-4 weeks)
5. **Notifications & Webhooks**
   - Email notifications for task assignments
   - Slack integration for approvals
   - Webhook endpoints for external system integration
   - Activity timeline/audit logs

6. **Task Management**
   - View assigned tasks across workflows
   - Mark tasks complete/approve/reject
   - Task reassignment
   - Performance metrics and SLAs

7. **Advanced Node Types**
   - Conditional (if/else) nodes with branching logic
   - Parallel (and/or) nodes for concurrent paths
   - Wait/delay nodes for scheduled execution
   - Webhook nodes for external integrations
   - Loop/repeat nodes for iterative processes

8. **Visual Enhancements**
   - Zoom-to-fit selected nodes
   - Multi-select with drag-move
   - Node grouping/subworkflows
   - Connection validation (prevent invalid connections)
   - Visual performance metrics overlay

### Lower Priority (4+ weeks)
9. **Analytics & Reporting**
   - Workflow execution history
   - Performance dashboards (average completion time, bottlenecks)
   - Export reports as PDF
   - Heatmaps for task duration analysis

10. **Mobile Support**
    - Responsive UI for mobile/tablet
    - Touch-friendly controls
    - Mobile-specific navigation

11. **Collaboration Features**
    - Real-time collaborative editing (WebSocket)
    - Comments on nodes
    - Change tracking and merge conflicts
    - Activity feed

12. **Testing & Automation**
    - Unit tests for validation logic
    - E2E tests with Playwright
    - Load testing for simulation mode
    - Test coverage reporting

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **React Flow 11** - Node-based canvas
- **TanStack Query v5** - Server state management
- **Wouter** - Lightweight routing
- **shadcn/ui** - Component library
- **Tailwind CSS 3** - Styling
- **Zod** - Runtime type validation
- **React Hook Form** - Form management

### Backend
- **Express.js** - HTTP server
- **Node.js** - Runtime
- **Octokit** - GitHub API client
- **TypeScript** - Type safety

### Build & Dev
- **Vite** - Fast bundler
- **TSX** - TypeScript executor
- **ESBuild** - JavaScript compiler

## 📝 Environment Variables

None required for development. Optional GitHub integration:
- `REPLIT_CONNECTORS_HOSTNAME` - Auto-configured by Replit
- `REPL_IDENTITY` - Auto-configured by Replit

## 🔐 Security Considerations

- ✅ Type validation for all API inputs (Zod)
- ✅ No sensitive data in frontend state
- ✅ GitHub token managed via Replit connector
- ✅ CORS headers configured in Express
- ⚠️ Future: Add rate limiting, input sanitization, CSRF protection

## 📦 Project Size

- **Compressed**: 1.3 MB (with node_modules excluded)
- **Source Code**: ~2,500 lines of TypeScript/JSX
- **Components**: 30+ React components
- **API Endpoints**: 3 (automations, simulate, push-github)

## 🎓 Learning Resources

- [React Flow Docs](https://reactflow.dev/)
- [Shadcn UI Docs](https://ui.shadcn.com/)
- [TanStack Query Docs](https://tanstack.com/query/latest)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Express.js Guide](https://expressjs.com/)

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

This project was built as a demonstration of full-stack React development. Contributions welcome!

---

**Created**: December 2024
**Status**: MVP Complete ✅
**Next Steps**: Database integration, authentication, advanced node types
