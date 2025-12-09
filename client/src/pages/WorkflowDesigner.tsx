import { useState, useCallback, useEffect, useMemo } from 'react';
import TopBar from '@/components/workflow/TopBar';
import NodePalette from '@/components/workflow/NodePalette';
import WorkflowCanvas from '@/components/workflow/WorkflowCanvas';
import NodeConfigPanel from '@/components/workflow/NodeConfigPanel';
import TestingPanel from '@/components/workflow/TestingPanel';
import { useToast } from '@/hooks/use-toast';
import type { WorkflowNode, WorkflowEdge, NodeType, WorkflowNodeData } from '@/lib/workflow-types';
import { validateWorkflow } from '@/lib/validation';

export default function WorkflowDesigner() {
  const [workflowName, setWorkflowName] = useState('New Employee Onboarding');
  const [nodes, setNodes] = useState<WorkflowNode[]>([]);
  const [edges, setEdges] = useState<WorkflowEdge[]>([]);
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(null);
  const [isTestingOpen, setIsTestingOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const { toast } = useToast();
  
  const validationErrors = useMemo(() => validateWorkflow(nodes, edges), [nodes, edges]);
  const errorsByNodeId = useMemo(() => {
    const map = new Map<string, string[]>();
    validationErrors.forEach(error => {
      if (error.nodeId) {
        if (!map.has(error.nodeId)) map.set(error.nodeId, []);
        map.get(error.nodeId)!.push(error.message);
      }
    });
    return map;
  }, [validationErrors]);
  
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);
  
  const handleDragStart = useCallback((event: React.DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  }, []);
  
  const handleNodeUpdate = useCallback((nodeId: string, data: Partial<WorkflowNodeData>) => {
    setNodes(prev => prev.map(node => 
      node.id === nodeId 
        ? { ...node, data: { ...node.data, ...data } as WorkflowNodeData }
        : node
    ));
    setSelectedNode(prev => 
      prev?.id === nodeId 
        ? { ...prev, data: { ...prev.data, ...data } as WorkflowNodeData }
        : prev
    );
  }, []);
  
  const handleNodeDelete = useCallback((nodeId: string) => {
    setNodes(prev => prev.filter(n => n.id !== nodeId));
    setEdges(prev => prev.filter(e => e.source !== nodeId && e.target !== nodeId));
    setSelectedNode(null);
    toast({ title: 'Node deleted', description: 'The node has been removed from the workflow.' });
  }, [toast]);
  
  const handleNodeSelect = useCallback((node: WorkflowNode | null) => {
    setSelectedNode(node);
  }, []);
  
  const handleExport = useCallback(() => {
    const workflow = {
      name: workflowName,
      nodes,
      edges,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(workflow, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${workflowName.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: 'Workflow exported', description: 'The workflow has been downloaded as JSON.' });
  }, [workflowName, nodes, edges, toast]);
  
  const handleImport = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const workflow = JSON.parse(event.target?.result as string);
          if (workflow.nodes && workflow.edges) {
            setWorkflowName(workflow.name || 'Imported Workflow');
            setNodes(workflow.nodes);
            setEdges(workflow.edges);
            setSelectedNode(null);
            toast({ title: 'Workflow imported', description: 'The workflow has been loaded successfully.' });
          } else {
            throw new Error('Invalid workflow format');
          }
        } catch (error) {
          toast({ 
            title: 'Import failed', 
            description: 'The file could not be parsed. Please check the format.',
            variant: 'destructive',
          });
        }
      };
      reader.readAsText(file);
    };
    input.click();
  }, [toast]);
  
  return (
    <div className="h-screen flex flex-col bg-background" data-testid="workflow-designer">
      <TopBar
        workflowName={workflowName}
        onWorkflowNameChange={setWorkflowName}
        onTest={() => setIsTestingOpen(true)}
        onExport={handleExport}
        onImport={handleImport}
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
      />
      
      <div className="flex-1 flex overflow-hidden">
        <NodePalette onDragStart={handleDragStart} />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <WorkflowCanvas
            nodes={nodes}
            edges={edges}
            onNodesChange={setNodes}
            onEdgesChange={setEdges}
            onNodeSelect={handleNodeSelect}
            selectedNodeId={selectedNode?.id || null}
            errorsByNodeId={errorsByNodeId}
          />
          
          <TestingPanel
            nodes={nodes}
            edges={edges}
            isOpen={isTestingOpen}
            onClose={() => setIsTestingOpen(false)}
          />
        </div>
        
        <NodeConfigPanel
          node={selectedNode}
          onUpdate={handleNodeUpdate}
          onDelete={handleNodeDelete}
          onClose={() => setSelectedNode(null)}
        />
      </div>
    </div>
  );
}
