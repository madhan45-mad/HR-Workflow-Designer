import { z } from "zod";

export const automatedActionSchema = z.object({
  id: z.string(),
  label: z.string(),
  params: z.array(z.string()),
});

export type AutomatedAction = z.infer<typeof automatedActionSchema>;

export const workflowNodeDataSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('start'),
    title: z.string(),
    metadata: z.array(z.object({ key: z.string(), value: z.string() })),
  }),
  z.object({
    type: z.literal('task'),
    title: z.string(),
    description: z.string(),
    assignee: z.string(),
    dueDate: z.string(),
    customFields: z.array(z.object({ key: z.string(), value: z.string() })),
  }),
  z.object({
    type: z.literal('approval'),
    title: z.string(),
    approverRole: z.string(),
    autoApproveThreshold: z.number(),
  }),
  z.object({
    type: z.literal('automated'),
    title: z.string(),
    actionId: z.string(),
    actionLabel: z.string(),
    parameters: z.record(z.string()),
  }),
  z.object({
    type: z.literal('end'),
    endMessage: z.string(),
    showSummary: z.boolean(),
  }),
]);

export const workflowNodeSchema = z.object({
  id: z.string(),
  type: z.string(),
  position: z.object({ x: z.number(), y: z.number() }),
  data: workflowNodeDataSchema,
});

export const workflowEdgeSchema = z.object({
  id: z.string(),
  source: z.string(),
  target: z.string(),
  animated: z.boolean().optional(),
  style: z.object({ strokeWidth: z.number() }).optional(),
});

export const simulateWorkflowRequestSchema = z.object({
  nodes: z.array(workflowNodeSchema),
  edges: z.array(workflowEdgeSchema),
});

export type WorkflowNode = z.infer<typeof workflowNodeSchema>;
export type WorkflowEdge = z.infer<typeof workflowEdgeSchema>;
export type SimulateWorkflowRequest = z.infer<typeof simulateWorkflowRequestSchema>;
