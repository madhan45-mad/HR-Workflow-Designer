# HR Workflow Designer - Design Guidelines

## Design Approach: Modern Productivity System

**Selected Approach:** Design System (Linear + Notion + Figma patterns)  
**Rationale:** Enterprise productivity tool requiring clarity, efficiency, and professional polish. Drawing from Linear's clean aesthetics, Notion's flexible panels, and Figma's canvas-based interactions.

**Core Principles:**
- Clarity over decoration
- Function-first hierarchy
- Professional yet modern
- Canvas-centric layout

---

## Typography System

**Primary Font:** Inter (via Google Fonts CDN)  
**Secondary Font:** JetBrains Mono (for technical elements, node IDs, JSON)

**Hierarchy:**
- Page title: text-2xl font-semibold (24px)
- Section headers: text-lg font-medium (18px)
- Node titles: text-sm font-medium (14px)
- Body text: text-sm (14px)
- Labels/metadata: text-xs font-medium uppercase tracking-wide (12px)
- Technical content: text-xs font-mono (12px)

---

## Layout System

**Spacing Units:** Use Tailwind's 2, 3, 4, 6, 8, 12, 16 for consistent rhythm
- Component padding: p-4, p-6
- Section gaps: gap-4, gap-6
- Canvas margins: m-2, m-4
- Form field spacing: space-y-4

**Grid Structure:**
```
┌─────────────────────────────────────────────────┐
│ Top Bar (h-14)                                  │
├──────┬────────────────────────────────┬─────────┤
│ Node │                                │  Config │
│Panel │     Canvas Area                │  Panel  │
│(w-64)│     (flex-1)                   │  (w-80) │
│      │                                │         │
│      ├────────────────────────────────┤         │
│      │  Testing Panel (h-64, hidden)  │         │
└──────┴────────────────────────────────┴─────────┘
```

---

## Component Library

### Top Navigation Bar
- Full-width, border-b, bg-white, h-14
- Left: Logo/title (text-xl font-semibold)
- Center: Workflow name (editable inline, text-base)
- Right: Action buttons (Test Workflow, Export, Import) with gap-2

### Node Palette Sidebar (Left)
- Fixed w-64, border-r, bg-gray-50/50
- Section header: "Node Types" (text-xs font-medium uppercase)
- Draggable node cards: p-3, rounded-lg, border, shadow-sm, bg-white
- Each card shows: Icon (from Heroicons), node name, brief descriptor (text-xs text-gray-600)
- Visual grouping: Start/End together, Task/Approval together, Automated separate

### Configuration Panel (Right)
- Fixed w-80, border-l, bg-white
- Appears when node selected
- Header: Node type badge + close button
- Form sections with space-y-6
- Field labels: text-sm font-medium, mb-1
- Input fields: Full-width, p-2.5, border, rounded-md, text-sm
- Section dividers: border-t, mt-6, pt-6
- Action buttons at bottom: gap-3, sticky positioning

### Canvas Area
- Flex-1 background with subtle dot grid pattern (bg-gray-50)
- React Flow wrapper fills entire area
- Zoom controls: Fixed bottom-right, gap-2, p-2, bg-white, rounded-lg, shadow-lg

### Testing Sandbox Panel
- Slides up from bottom when activated (h-64)
- Border-t, bg-white, shadow-2xl
- Three columns layout:
  - Workflow JSON (w-1/3, font-mono, text-xs)
  - Execution Timeline (w-1/3, step-by-step)
  - Validation Results (w-1/3, success/error states)
- Header with close button and "Re-run Test" action

### Node Visual Design
Each node type has distinct visual treatment:

**Start Node:**
- Rounded-full shape, w-24 h-24
- Thick border (border-4)
- Single output handle (right side)

**Task Node:**
- Rounded-lg, p-4, min-w-48
- Icon in top-left corner
- Title (text-sm font-medium)
- Assignee and due date (text-xs text-gray-600)
- Input/output handles (left/right)

**Approval Node:**
- Rounded-lg with angled top corners (custom clip-path alternative: tilted header)
- Badge showing approver role
- Threshold indicator
- Input/output handles

**Automated Step Node:**
- Rectangular with distinct treatment
- Icon indicating automation
- Action name prominent
- Parameter count indicator
- Input/output handles

**End Node:**
- Rounded-full shape, w-24 h-24
- Thick border (border-4)
- Single input handle (left side)

**Node States:**
- Default: border-2
- Selected: ring-2 ring-offset-2
- Error: border-red-500
- Connected: Subtle glow effect via shadow

### Form Components

**Text Input:**
- p-2.5, border, rounded-md
- Focus: ring-2, ring-offset-1

**Select Dropdown:**
- Matches input styling
- Chevron icon (Heroicons)

**Date Input:**
- Standard input with calendar icon

**Toggle Switch:**
- Modern toggle (w-11 h-6, rounded-full)
- Thumb slides with transition

**Key-Value Pairs:**
- Dynamic add/remove rows
- Two-column grid (grid-cols-2, gap-3)
- Remove button (icon-only, text-red-600)

**Action Buttons:**
- Primary: px-4 py-2, rounded-md, font-medium
- Secondary: px-4 py-2, rounded-md, border
- Danger: Similar styling with destructive intent
- Icon buttons: p-2, rounded-md (for close, delete actions)

---

## Icons
**Library:** Heroicons (via CDN)  
**Usage:**
- Node types: 20px icons (Heroicons outline)
- Actions/buttons: 16px icons
- Status indicators: 14px icons

---

## Images
**No hero images required** - this is a tool-focused application. Use icons and clean UI exclusively.

---

## Animation Guidelines
**Minimal animations only:**
- Panel slide-ins: 200ms ease-out
- Node selection: Instant ring appearance
- Form validation feedback: 150ms shake on error
- Edge drawing: React Flow default behavior
**No decorative animations** - maintain professional tool aesthetic

---

## Additional Specifications

**Edge/Connection Styling:**
- Bezier curves, stroke-width-2
- Animated flow direction indicator (small dots traveling along edge)
- Selected edge: Increased stroke-width

**Validation Indicators:**
- Error nodes: Red border + error icon badge
- Warning nodes: Yellow border + warning icon
- Success: Green checkmark badge

**Empty States:**
- Canvas: Centered message "Drag nodes from the sidebar to begin"
- Config panel: "Select a node to configure"
- Testing panel: "Design a workflow and click Test to simulate"

This design creates a professional, efficient workflow designer that prioritizes usability and clarity while maintaining modern visual standards appropriate for enterprise HR tools.