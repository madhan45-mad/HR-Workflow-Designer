import type { WorkflowNode, WorkflowEdge, ValidationError } from '@/lib/workflow-types';

export function validateWorkflow(nodes: WorkflowNode[], edges: WorkflowEdge[]): ValidationError[] {
  const errors: ValidationError[] = [];

  const startNodes = nodes.filter((n) => n.data.type === 'start');
  const endNodes = nodes.filter((n) => n.data.type === 'end');

  if (startNodes.length === 0) {
    errors.push({ message: 'Workflow must have a Start node', type: 'error' });
  } else if (startNodes.length > 1) {
    errors.push({ message: 'Workflow can only have one Start node', type: 'error' });
  }

  if (endNodes.length === 0) {
    errors.push({ message: 'Workflow must have an End node', type: 'error' });
  }

  nodes.forEach((node) => {
    if (node.data.type === 'start') {
      const hasOutgoing = edges.some((e) => e.source === node.id);
      if (!hasOutgoing) {
        errors.push({
          nodeId: node.id,
          message: 'Must connect to next node',
          type: 'error',
        });
      }
    } else if (node.data.type === 'end') {
      const hasIncoming = edges.some((e) => e.target === node.id);
      if (!hasIncoming) {
        errors.push({
          nodeId: node.id,
          message: 'Must have incoming connection',
          type: 'error',
        });
      }
    } else {
      const hasIncoming = edges.some((e) => e.target === node.id);
      const hasOutgoing = edges.some((e) => e.source === node.id);
      if (!hasIncoming) {
        errors.push({
          nodeId: node.id,
          message: 'Not connected',
          type: 'warning',
        });
      }
      if (!hasOutgoing) {
        errors.push({
          nodeId: node.id,
          message: 'No outgoing connection',
          type: 'warning',
        });
      }
    }
  });

  return errors;
}
