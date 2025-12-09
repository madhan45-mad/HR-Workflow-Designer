import { Node, Edge } from 'reactflow';

export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

export interface KeyValuePair {
  key: string;
  value: string;
}

export interface StartNodeData {
  type: 'start';
  title: string;
  metadata: KeyValuePair[];
}

export interface TaskNodeData {
  type: 'task';
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: KeyValuePair[];
}

export interface ApprovalNodeData {
  type: 'approval';
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
}

export interface AutomatedNodeData {
  type: 'automated';
  title: string;
  actionId: string;
  actionLabel: string;
  parameters: Record<string, string>;
}

export interface EndNodeData {
  type: 'end';
  endMessage: string;
  showSummary: boolean;
}

export type WorkflowNodeData = 
  | StartNodeData 
  | TaskNodeData 
  | ApprovalNodeData 
  | AutomatedNodeData 
  | EndNodeData;

export type WorkflowNode = Node<WorkflowNodeData>;
export type WorkflowEdge = Edge;

export interface AutomatedAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationStep {
  nodeId: string;
  nodeType: NodeType;
  title: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  message: string;
  timestamp: number;
}

export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors: string[];
}

export interface ValidationError {
  nodeId?: string;
  message: string;
  type: 'error' | 'warning';
}

export const defaultNodeData: Record<NodeType, () => WorkflowNodeData> = {
  start: () => ({
    type: 'start',
    title: 'Start',
    metadata: [],
  }),
  task: () => ({
    type: 'task',
    title: 'New Task',
    description: '',
    assignee: '',
    dueDate: '',
    customFields: [],
  }),
  approval: () => ({
    type: 'approval',
    title: 'Approval',
    approverRole: 'Manager',
    autoApproveThreshold: 0,
  }),
  automated: () => ({
    type: 'automated',
    title: 'Automated Step',
    actionId: '',
    actionLabel: '',
    parameters: {},
  }),
  end: () => ({
    type: 'end',
    endMessage: 'Workflow completed',
    showSummary: true,
  }),
};

export const nodeTypeLabels: Record<NodeType, string> = {
  start: 'Start Node',
  task: 'Task Node',
  approval: 'Approval Node',
  automated: 'Automated Step',
  end: 'End Node',
};

export const nodeTypeDescriptions: Record<NodeType, string> = {
  start: 'Workflow entry point',
  task: 'Human task assignment',
  approval: 'Manager approval step',
  automated: 'System-triggered action',
  end: 'Workflow completion',
};
