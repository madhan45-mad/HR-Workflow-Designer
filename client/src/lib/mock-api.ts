import type { AutomatedAction, SimulationResult, WorkflowNode, WorkflowEdge } from './workflow-types';

export async function getAutomatedActions(): Promise<AutomatedAction[]> {
  try {
    const response = await fetch('/api/automations');
    if (!response.ok) throw new Error('Failed to fetch actions');
    return response.json();
  } catch (error) {
    console.error('Error fetching automated actions:', error);
    return [];
  }
}

export async function simulateWorkflow(nodes: WorkflowNode[], edges: WorkflowEdge[]): Promise<SimulationResult> {
  try {
    const response = await fetch('/api/simulate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nodes, edges }),
    });
    if (!response.ok) throw new Error('Simulation failed');
    return response.json();
  } catch (error) {
    console.error('Error simulating workflow:', error);
    return {
      success: false,
      steps: [],
      errors: ['Simulation failed: ' + (error instanceof Error ? error.message : 'Unknown error')],
    };
  }
}
