import type { WorkflowNode, WorkflowEdge } from "@shared/schema";

export interface SimulationStep {
  nodeId: string;
  nodeType: string;
  title: string;
  status: "pending" | "running" | "completed" | "failed";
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
  type: "error" | "warning";
}

export function validateWorkflow(nodes: WorkflowNode[], edges: WorkflowEdge[]): ValidationError[] {
  const errors: ValidationError[] = [];

  const startNodes = nodes.filter((n) => n.data.type === "start");
  const endNodes = nodes.filter((n) => n.data.type === "end");

  if (startNodes.length === 0) {
    errors.push({ message: "Workflow must have a Start node", type: "error" });
  } else if (startNodes.length > 1) {
    errors.push({ message: "Workflow can only have one Start node", type: "error" });
  }

  if (endNodes.length === 0) {
    errors.push({ message: "Workflow must have an End node", type: "error" });
  }

  nodes.forEach((node) => {
    if (node.data.type === "start") {
      const hasOutgoing = edges.some((e) => e.source === node.id);
      if (!hasOutgoing) {
        errors.push({
          nodeId: node.id,
          message: "Start node must have an outgoing connection",
          type: "error",
        });
      }
    } else if (node.data.type === "end") {
      const hasIncoming = edges.some((e) => e.target === node.id);
      if (!hasIncoming) {
        errors.push({
          nodeId: node.id,
          message: "End node must have an incoming connection",
          type: "error",
        });
      }
    } else {
      const hasIncoming = edges.some((e) => e.target === node.id);
      const hasOutgoing = edges.some((e) => e.source === node.id);
      if (!hasIncoming) {
        errors.push({
          nodeId: node.id,
          message: `${("title" in node.data ? node.data.title : node.data.type)} is not connected`,
          type: "warning",
        });
      }
      if (!hasOutgoing) {
        errors.push({
          nodeId: node.id,
          message: `${("title" in node.data ? node.data.title : node.data.type)} has no outgoing connection`,
          type: "warning",
        });
      }
    }
  });

  return errors;
}

function hasCycle(nodes: WorkflowNode[], edges: WorkflowEdge[]): boolean {
  const adjacency = new Map<string, string[]>();
  nodes.forEach((n) => adjacency.set(n.id, []));
  edges.forEach((e) => {
    const arr = adjacency.get(e.source);
    if (arr) arr.push(e.target);
  });

  const visited = new Set<string>();
  const recursionStack = new Set<string>();

  function dfs(nodeId: string): boolean {
    visited.add(nodeId);
    recursionStack.add(nodeId);

    const neighbors = adjacency.get(nodeId) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) return true;
      } else if (recursionStack.has(neighbor)) {
        return true;
      }
    }

    recursionStack.delete(nodeId);
    return false;
  }

  for (const node of nodes) {
    if (!visited.has(node.id)) {
      if (dfs(node.id)) return true;
    }
  }

  return false;
}

function getStepMessage(node: WorkflowNode): string {
  const data = node.data as any;
  switch (data.type) {
    case "start":
      return `Workflow started`;
    case "task":
      return `Task "${data.title}" assigned to ${data.assignee || "unassigned"}`;
    case "approval":
      return `Awaiting approval from ${data.approverRole}`;
    case "automated":
      return `Executing: ${data.actionLabel || data.actionId || "No action configured"}`;
    case "end":
      return data.endMessage || "Workflow completed";
    default:
      return "Step executed";
  }
}

export function simulateWorkflow(nodes: WorkflowNode[], edges: WorkflowEdge[]): SimulationResult {
  const validationErrors = validateWorkflow(nodes, edges);
  const criticalErrors = validationErrors.filter((e) => e.type === "error");

  if (criticalErrors.length > 0) {
    return {
      success: false,
      steps: [],
      errors: criticalErrors.map((e) => e.message),
    };
  }

  if (hasCycle(nodes, edges)) {
    return {
      success: false,
      steps: [],
      errors: ["Workflow contains a cycle - execution would loop infinitely"],
    };
  }

  const steps: SimulationStep[] = [];
  const startNode = nodes.find((n) => n.data.type === "start");
  if (!startNode) {
    return { success: false, steps: [], errors: ["No start node found"] };
  }

  const adjacency = new Map<string, string[]>();
  nodes.forEach((n) => adjacency.set(n.id, []));
  edges.forEach((e) => {
    const arr = adjacency.get(e.source);
    if (arr) arr.push(e.target);
  });

  const queue = [startNode.id];
  const visited = new Set<string>();
  let stepTime = Date.now();

  while (queue.length > 0) {
    const nodeId = queue.shift()!;
    if (visited.has(nodeId)) continue;
    visited.add(nodeId);

    const node = nodes.find((n) => n.id === nodeId);
    if (!node) continue;

    const step: SimulationStep = {
      nodeId: node.id,
      nodeType: node.data.type,
      title: "title" in node.data ? node.data.title : node.data.type,
      status: "completed",
      message: getStepMessage(node),
      timestamp: stepTime,
    };
    steps.push(step);
    stepTime += 1000;

    const neighbors = adjacency.get(nodeId) || [];
    neighbors.forEach((n) => queue.push(n));
  }

  return {
    success: true,
    steps,
    errors: validationErrors.filter((e) => e.type === "warning").map((e) => e.message),
  };
}
