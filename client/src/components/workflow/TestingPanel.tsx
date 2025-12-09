import { useState } from 'react';
import { X, Play, CheckCircle, XCircle, AlertCircle, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { WorkflowNode, WorkflowEdge, SimulationResult, SimulationStep } from '@/lib/workflow-types';
import { simulateWorkflow } from '@/lib/mock-api';

interface TestingPanelProps {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  isOpen: boolean;
  onClose: () => void;
}

export default function TestingPanel({ nodes, edges, isOpen, onClose }: TestingPanelProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [showJson, setShowJson] = useState(false);
  
  if (!isOpen) return null;
  
  const runSimulation = async () => {
    setIsRunning(true);
    setResult(null);
    try {
      const simResult = await simulateWorkflow(nodes, edges);
      setResult(simResult);
    } catch (error) {
      setResult({
        success: false,
        steps: [],
        errors: ['Simulation failed: ' + (error instanceof Error ? error.message : 'Unknown error')],
      });
    } finally {
      setIsRunning(false);
    }
  };
  
  const workflowJson = JSON.stringify({ nodes, edges }, null, 2);
  
  return (
    <div className="h-72 border-t bg-white dark:bg-background shadow-2xl flex flex-col" data-testid="testing-panel">
      <div className="p-3 border-b flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-medium">Workflow Testing</h3>
          {result && (
            <Badge variant={result.success ? 'default' : 'destructive'}>
              {result.success ? 'Passed' : 'Failed'}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" onClick={runSimulation} disabled={isRunning || nodes.length === 0} data-testid="button-run-test">
            <Play className="w-4 h-4 mr-2" />
            {isRunning ? 'Running...' : 'Run Test'}
          </Button>
          <Button size="icon" variant="ghost" onClick={onClose} data-testid="button-close-testing">
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      <div className="flex-1 grid grid-cols-3 divide-x overflow-hidden">
        <div className="flex flex-col overflow-hidden">
          <div className="p-2 border-b flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Workflow JSON</span>
            <Button size="sm" variant="ghost" onClick={() => setShowJson(!showJson)} data-testid="button-toggle-json">
              {showJson ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </Button>
          </div>
          <ScrollArea className="flex-1 p-2">
            <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap break-all">
              {showJson ? workflowJson : `${nodes.length} nodes, ${edges.length} connections`}
            </pre>
          </ScrollArea>
        </div>
        
        <div className="flex flex-col overflow-hidden">
          <div className="p-2 border-b">
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Execution Timeline</span>
          </div>
          <ScrollArea className="flex-1 p-2">
            {!result && !isRunning && (
              <p className="text-xs text-muted-foreground text-center py-4">
                Click "Run Test" to simulate workflow
              </p>
            )}
            {isRunning && (
              <div className="flex items-center justify-center py-4 gap-2">
                <Clock className="w-4 h-4 animate-spin text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Simulating...</span>
              </div>
            )}
            {result && result.steps.length > 0 && (
              <div className="space-y-2">
                {result.steps.map((step, index) => (
                  <StepItem key={index} step={step} index={index} />
                ))}
              </div>
            )}
          </ScrollArea>
        </div>
        
        <div className="flex flex-col overflow-hidden">
          <div className="p-2 border-b">
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Validation Results</span>
          </div>
          <ScrollArea className="flex-1 p-2">
            {!result && (
              <p className="text-xs text-muted-foreground text-center py-4">
                Design a workflow and click Test to simulate
              </p>
            )}
            {result && (
              <div className="space-y-2">
                {result.success ? (
                  <div className="flex items-start gap-2 p-2 rounded-md bg-emerald-50 dark:bg-emerald-900/20">
                    <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">Validation Passed</p>
                      <p className="text-xs text-emerald-600 dark:text-emerald-400">Workflow structure is valid</p>
                    </div>
                  </div>
                ) : (
                  result.errors.map((error, index) => (
                    <div key={index} className="flex items-start gap-2 p-2 rounded-md bg-destructive/10">
                      <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                      <p className="text-xs text-destructive">{error}</p>
                    </div>
                  ))
                )}
                {result.success && result.errors.length > 0 && (
                  <>
                    <div className="border-t my-2" />
                    <p className="text-xs font-medium text-muted-foreground">Warnings:</p>
                    {result.errors.map((warning, index) => (
                      <div key={index} className="flex items-start gap-2 p-2 rounded-md bg-amber-50 dark:bg-amber-900/20">
                        <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        <p className="text-xs text-amber-700 dark:text-amber-300">{warning}</p>
                      </div>
                    ))}
                  </>
                )}
              </div>
            )}
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}

function StepItem({ step, index }: { step: SimulationStep; index: number }) {
  const getIcon = () => {
    switch (step.status) {
      case 'completed':
        return <CheckCircle className="w-3 h-3 text-emerald-600" />;
      case 'failed':
        return <XCircle className="w-3 h-3 text-destructive" />;
      case 'running':
        return <Clock className="w-3 h-3 text-blue-600 animate-spin" />;
      default:
        return <Clock className="w-3 h-3 text-muted-foreground" />;
    }
  };
  
  return (
    <div className="flex items-start gap-2 p-2 rounded-md bg-muted/50" data-testid={`step-${index}`}>
      <div className="shrink-0 mt-0.5">{getIcon()}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-medium">{step.title}</span>
          <Badge variant="outline" className="text-[10px]">{step.nodeType}</Badge>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">{step.message}</p>
      </div>
    </div>
  );
}
