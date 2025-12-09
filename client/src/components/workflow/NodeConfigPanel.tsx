import { useEffect, useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import type { WorkflowNode, WorkflowNodeData, KeyValuePair, AutomatedAction } from '@/lib/workflow-types';
import { nodeTypeLabels } from '@/lib/workflow-types';
import { getAutomatedActions } from '@/lib/mock-api';

interface NodeConfigPanelProps {
  node: WorkflowNode | null;
  onUpdate: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  onDelete: (nodeId: string) => void;
  onClose: () => void;
}

export default function NodeConfigPanel({ node, onUpdate, onDelete, onClose }: NodeConfigPanelProps) {
  const [automatedActions, setAutomatedActions] = useState<AutomatedAction[]>([]);
  
  useEffect(() => {
    getAutomatedActions().then(setAutomatedActions);
  }, []);
  
  if (!node) {
    return (
      <div className="w-80 border-l bg-white dark:bg-background flex flex-col" data-testid="config-panel-empty">
        <div className="flex-1 flex items-center justify-center p-6">
          <p className="text-sm text-muted-foreground text-center">
            Select a node to configure
          </p>
        </div>
      </div>
    );
  }
  
  const handleChange = (key: string, value: any) => {
    onUpdate(node.id, { [key]: value } as Partial<WorkflowNodeData>);
  };
  
  const renderForm = () => {
    switch (node.data.type) {
      case 'start':
        return <StartNodeForm data={node.data} onChange={handleChange} />;
      case 'task':
        return <TaskNodeForm data={node.data} onChange={handleChange} />;
      case 'approval':
        return <ApprovalNodeForm data={node.data} onChange={handleChange} />;
      case 'automated':
        return <AutomatedNodeForm data={node.data} onChange={handleChange} actions={automatedActions} />;
      case 'end':
        return <EndNodeForm data={node.data} onChange={handleChange} />;
      default:
        return null;
    }
  };
  
  return (
    <div className="w-80 border-l bg-white dark:bg-background flex flex-col" data-testid="config-panel">
      <div className="p-4 border-b flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="secondary">{nodeTypeLabels[node.data.type]}</Badge>
        </div>
        <Button size="icon" variant="ghost" onClick={onClose} data-testid="button-close-panel">
          <X className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {renderForm()}
      </div>
      
      <div className="p-4 border-t">
        <Button variant="destructive" className="w-full" onClick={() => onDelete(node.id)} data-testid="button-delete-node">
          <Trash2 className="w-4 h-4 mr-2" />
          Delete Node
        </Button>
      </div>
    </div>
  );
}

function StartNodeForm({ data, onChange }: { data: any; onChange: (key: string, value: any) => void }) {
  const addMetadata = () => {
    const newMetadata = [...(data.metadata || []), { key: '', value: '' }];
    onChange('metadata', newMetadata);
  };
  
  const updateMetadata = (index: number, field: 'key' | 'value', value: string) => {
    const newMetadata = [...data.metadata];
    newMetadata[index] = { ...newMetadata[index], [field]: value };
    onChange('metadata', newMetadata);
  };
  
  const removeMetadata = (index: number) => {
    const newMetadata = data.metadata.filter((_: any, i: number) => i !== index);
    onChange('metadata', newMetadata);
  };
  
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="start-title">Start Title</Label>
        <Input
          id="start-title"
          value={data.title}
          onChange={(e) => onChange('title', e.target.value)}
          placeholder="Enter start title"
          data-testid="input-start-title"
        />
      </div>
      
      <Separator />
      
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Metadata</Label>
          <Button size="sm" variant="outline" onClick={addMetadata} data-testid="button-add-metadata">
            <Plus className="w-3 h-3 mr-1" /> Add
          </Button>
        </div>
        
        {data.metadata?.map((item: KeyValuePair, index: number) => (
          <div key={index} className="grid grid-cols-5 gap-2">
            <Input
              className="col-span-2"
              placeholder="Key"
              value={item.key}
              onChange={(e) => updateMetadata(index, 'key', e.target.value)}
              data-testid={`input-metadata-key-${index}`}
            />
            <Input
              className="col-span-2"
              placeholder="Value"
              value={item.value}
              onChange={(e) => updateMetadata(index, 'value', e.target.value)}
              data-testid={`input-metadata-value-${index}`}
            />
            <Button size="icon" variant="ghost" onClick={() => removeMetadata(index)} data-testid={`button-remove-metadata-${index}`}>
              <Trash2 className="w-3 h-3 text-destructive" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

function TaskNodeForm({ data, onChange }: { data: any; onChange: (key: string, value: any) => void }) {
  const addCustomField = () => {
    const newFields = [...(data.customFields || []), { key: '', value: '' }];
    onChange('customFields', newFields);
  };
  
  const updateCustomField = (index: number, field: 'key' | 'value', value: string) => {
    const newFields = [...data.customFields];
    newFields[index] = { ...newFields[index], [field]: value };
    onChange('customFields', newFields);
  };
  
  const removeCustomField = (index: number) => {
    const newFields = data.customFields.filter((_: any, i: number) => i !== index);
    onChange('customFields', newFields);
  };
  
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="task-title">Title *</Label>
        <Input
          id="task-title"
          value={data.title}
          onChange={(e) => onChange('title', e.target.value)}
          placeholder="Enter task title"
          data-testid="input-task-title"
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="task-description">Description</Label>
        <Textarea
          id="task-description"
          value={data.description}
          onChange={(e) => onChange('description', e.target.value)}
          placeholder="Describe the task..."
          className="resize-none"
          rows={3}
          data-testid="input-task-description"
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="task-assignee">Assignee</Label>
        <Input
          id="task-assignee"
          value={data.assignee}
          onChange={(e) => onChange('assignee', e.target.value)}
          placeholder="e.g., john.doe@company.com"
          data-testid="input-task-assignee"
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="task-dueDate">Due Date</Label>
        <Input
          id="task-dueDate"
          type="date"
          value={data.dueDate}
          onChange={(e) => onChange('dueDate', e.target.value)}
          data-testid="input-task-dueDate"
        />
      </div>
      
      <Separator />
      
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Custom Fields</Label>
          <Button size="sm" variant="outline" onClick={addCustomField} data-testid="button-add-customField">
            <Plus className="w-3 h-3 mr-1" /> Add
          </Button>
        </div>
        
        {data.customFields?.map((item: KeyValuePair, index: number) => (
          <div key={index} className="grid grid-cols-5 gap-2">
            <Input
              className="col-span-2"
              placeholder="Key"
              value={item.key}
              onChange={(e) => updateCustomField(index, 'key', e.target.value)}
              data-testid={`input-customField-key-${index}`}
            />
            <Input
              className="col-span-2"
              placeholder="Value"
              value={item.value}
              onChange={(e) => updateCustomField(index, 'value', e.target.value)}
              data-testid={`input-customField-value-${index}`}
            />
            <Button size="icon" variant="ghost" onClick={() => removeCustomField(index)} data-testid={`button-remove-customField-${index}`}>
              <Trash2 className="w-3 h-3 text-destructive" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ApprovalNodeForm({ data, onChange }: { data: any; onChange: (key: string, value: any) => void }) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="approval-title">Title</Label>
        <Input
          id="approval-title"
          value={data.title}
          onChange={(e) => onChange('title', e.target.value)}
          placeholder="Enter approval title"
          data-testid="input-approval-title"
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="approval-role">Approver Role</Label>
        <Select value={data.approverRole} onValueChange={(v) => onChange('approverRole', v)}>
          <SelectTrigger id="approval-role" data-testid="select-approval-role">
            <SelectValue placeholder="Select role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Manager">Manager</SelectItem>
            <SelectItem value="HRBP">HRBP</SelectItem>
            <SelectItem value="Director">Director</SelectItem>
            <SelectItem value="VP">VP</SelectItem>
            <SelectItem value="CEO">CEO</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="approval-threshold">Auto-approve Threshold (hours)</Label>
        <Input
          id="approval-threshold"
          type="number"
          min={0}
          value={data.autoApproveThreshold}
          onChange={(e) => onChange('autoApproveThreshold', parseInt(e.target.value) || 0)}
          placeholder="0 = disabled"
          data-testid="input-approval-threshold"
        />
        <p className="text-xs text-muted-foreground">Set to 0 to disable auto-approval</p>
      </div>
    </div>
  );
}

function AutomatedNodeForm({ data, onChange, actions }: { data: any; onChange: (key: string, value: any) => void; actions: AutomatedAction[] }) {
  const selectedAction = actions.find(a => a.id === data.actionId);
  
  const handleActionChange = (actionId: string) => {
    const action = actions.find(a => a.id === actionId);
    if (action) {
      const params: Record<string, string> = {};
      action.params.forEach(p => { params[p] = data.parameters?.[p] || ''; });
      onChange('actionId', actionId);
      onChange('actionLabel', action.label);
      onChange('parameters', params);
    }
  };
  
  const handleParamChange = (param: string, value: string) => {
    onChange('parameters', { ...data.parameters, [param]: value });
  };
  
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="automated-title">Title</Label>
        <Input
          id="automated-title"
          value={data.title}
          onChange={(e) => onChange('title', e.target.value)}
          placeholder="Enter step title"
          data-testid="input-automated-title"
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="automated-action">Action</Label>
        <Select value={data.actionId} onValueChange={handleActionChange}>
          <SelectTrigger id="automated-action" data-testid="select-automated-action">
            <SelectValue placeholder="Select an action" />
          </SelectTrigger>
          <SelectContent>
            {actions.map(action => (
              <SelectItem key={action.id} value={action.id}>{action.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      {selectedAction && selectedAction.params.length > 0 && (
        <>
          <Separator />
          <div className="space-y-4">
            <Label>Action Parameters</Label>
            {selectedAction.params.map(param => (
              <div key={param} className="space-y-2">
                <Label htmlFor={`param-${param}`} className="text-xs capitalize">{param}</Label>
                <Input
                  id={`param-${param}`}
                  value={data.parameters?.[param] || ''}
                  onChange={(e) => handleParamChange(param, e.target.value)}
                  placeholder={`Enter ${param}`}
                  data-testid={`input-param-${param}`}
                />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function EndNodeForm({ data, onChange }: { data: any; onChange: (key: string, value: any) => void }) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="end-message">End Message</Label>
        <Textarea
          id="end-message"
          value={data.endMessage}
          onChange={(e) => onChange('endMessage', e.target.value)}
          placeholder="Message shown when workflow completes"
          className="resize-none"
          rows={3}
          data-testid="input-end-message"
        />
      </div>
      
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label htmlFor="end-summary">Show Summary</Label>
          <p className="text-xs text-muted-foreground">Display workflow summary on completion</p>
        </div>
        <Switch
          id="end-summary"
          checked={data.showSummary}
          onCheckedChange={(v) => onChange('showSummary', v)}
          data-testid="switch-end-summary"
        />
      </div>
    </div>
  );
}
