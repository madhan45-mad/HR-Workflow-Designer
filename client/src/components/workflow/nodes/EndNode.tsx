import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Square, FileText, AlertCircle } from 'lucide-react';
import type { EndNodeData } from '@/lib/workflow-types';

interface EndNodeProps extends NodeProps<EndNodeData & { errors?: string[] }> {}

function EndNode({ data, selected }: EndNodeProps) {
  const hasErrors = (data.errors || []).length > 0;

  return (
    <div
      className={`
        flex items-center justify-center
        w-24 h-24 rounded-full
        transition-all duration-150
        ${
          hasErrors
            ? 'bg-red-100 dark:bg-red-900/30 border-4 border-red-500 dark:border-red-600'
            : 'bg-rose-500 dark:bg-rose-600 border-4 border-rose-600 dark:border-rose-500'
        }
        ${!hasErrors ? 'text-white' : 'text-red-700 dark:text-red-300'}
        ${selected && !hasErrors ? 'ring-2 ring-ring ring-offset-2 ring-offset-background' : ''}
      `}
      data-testid="node-end"
    >
      <Handle
        type="target"
        position={Position.Left}
        className={`!w-3 !h-3 !border-2 !border-white ${
          hasErrors
            ? '!bg-red-600 dark:!bg-red-500'
            : '!bg-rose-700 dark:!bg-rose-600'
        }`}
        data-testid="handle-target-end"
      />
      <div className="flex flex-col items-center gap-1">
        <Square className="w-5 h-5" />
        <span className="text-xs font-medium">End</span>
        {!hasErrors && data.showSummary && (
          <FileText className="w-3 h-3 opacity-70" />
        )}
        {hasErrors && <AlertCircle className="w-4 h-4" />}
      </div>
    </div>
  );
}

export default memo(EndNode);
