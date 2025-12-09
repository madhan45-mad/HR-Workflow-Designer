import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Zap, AlertCircle } from 'lucide-react';
import type { AutomatedNodeData } from '@/lib/workflow-types';

interface AutomatedNodeProps extends NodeProps<AutomatedNodeData & { errors?: string[] }> {}

function AutomatedNode({ data, selected }: AutomatedNodeProps) {
  const hasErrors = (data.errors || []).length > 0;

  return (
    <div
      className={`
        min-w-48 p-4 rounded-lg
        transition-all duration-150
        ${
          hasErrors
            ? 'bg-red-50 dark:bg-red-900/20 border-2 border-red-500 dark:border-red-600 shadow-sm'
            : 'bg-white dark:bg-card border-2 border-purple-200 dark:border-purple-800 shadow-sm'
        }
        ${selected && !hasErrors ? 'ring-2 ring-ring ring-offset-2 ring-offset-background border-purple-500 dark:border-purple-400' : ''}
      `}
      data-testid="node-automated"
    >
      <Handle
        type="target"
        position={Position.Left}
        className={`!w-3 !h-3 !border-2 !border-white ${
          hasErrors ? '!bg-red-500 dark:!bg-red-600' : '!bg-purple-500'
        }`}
        data-testid="handle-target-automated"
      />
      
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-md ${
          hasErrors
            ? 'bg-red-200 dark:bg-red-900/50'
            : 'bg-purple-100 dark:bg-purple-900/50'
        }`}>
          <Zap className={`w-4 h-4 ${
            hasErrors
              ? 'text-red-600 dark:text-red-400'
              : 'text-purple-600 dark:text-purple-400'
          }`} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-foreground truncate">{data.title}</h4>
          {data.actionLabel && (
            <p className="text-xs text-muted-foreground mt-1 truncate">Action: {data.actionLabel}</p>
          )}
          {hasErrors && (
            <div className="flex items-center gap-1 mt-2 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="w-3 h-3 flex-shrink-0" />
              <span>{data.errors?.[0]}</span>
            </div>
          )}
        </div>
      </div>
      
      <Handle
        type="source"
        position={Position.Right}
        className={`!w-3 !h-3 !border-2 !border-white ${
          hasErrors ? '!bg-red-500 dark:!bg-red-600' : '!bg-purple-500'
        }`}
        data-testid="handle-source-automated"
      />
    </div>
  );
}

export default memo(AutomatedNode);
