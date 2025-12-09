import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import type { ApprovalNodeData } from '@/lib/workflow-types';

interface ApprovalNodeProps extends NodeProps<ApprovalNodeData & { errors?: string[] }> {}

function ApprovalNode({ data, selected }: ApprovalNodeProps) {
  const hasErrors = (data.errors || []).length > 0;

  return (
    <div
      className={`
        min-w-48 p-4 rounded-lg
        transition-all duration-150
        ${
          hasErrors
            ? 'bg-red-50 dark:bg-red-900/20 border-2 border-red-500 dark:border-red-600 shadow-sm'
            : 'bg-white dark:bg-card border-2 border-amber-200 dark:border-amber-800 shadow-sm'
        }
        ${selected && !hasErrors ? 'ring-2 ring-ring ring-offset-2 ring-offset-background border-amber-500 dark:border-amber-400' : ''}
      `}
      data-testid="node-approval"
    >
      <Handle
        type="target"
        position={Position.Left}
        className={`!w-3 !h-3 !border-2 !border-white ${
          hasErrors ? '!bg-red-500 dark:!bg-red-600' : '!bg-amber-500'
        }`}
        data-testid="handle-target-approval"
      />
      
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-md ${
          hasErrors
            ? 'bg-red-200 dark:bg-red-900/50'
            : 'bg-amber-100 dark:bg-amber-900/50'
        }`}>
          <CheckCircle2 className={`w-4 h-4 ${
            hasErrors
              ? 'text-red-600 dark:text-red-400'
              : 'text-amber-600 dark:text-amber-400'
          }`} />
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-medium text-foreground">{data.title}</h4>
          <p className="text-xs text-muted-foreground mt-1">Role: {data.approverRole}</p>
          <p className="text-xs text-muted-foreground">Auto-approve: {data.autoApproveThreshold}%</p>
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
          hasErrors ? '!bg-red-500 dark:!bg-red-600' : '!bg-amber-500'
        }`}
        data-testid="handle-source-approval"
      />
    </div>
  );
}

export default memo(ApprovalNode);
