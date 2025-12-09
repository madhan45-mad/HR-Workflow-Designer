import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Play, AlertCircle } from 'lucide-react';
import type { StartNodeData } from '@/lib/workflow-types';

interface StartNodeProps extends NodeProps<StartNodeData & { errors?: string[] }> {}

function StartNode({ data, selected }: StartNodeProps) {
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
            : 'bg-emerald-500 dark:bg-emerald-600 border-4 border-emerald-600 dark:border-emerald-500'
        }
        ${!hasErrors ? 'text-white' : 'text-red-700 dark:text-red-300'}
        ${selected && !hasErrors ? 'ring-2 ring-ring ring-offset-2 ring-offset-background' : ''}
      `}
      data-testid="node-start"
    >
      <div className="flex flex-col items-center gap-1">
        <Play className="w-6 h-6" />
        <span className="text-xs font-medium">{data.title}</span>
        {hasErrors && <AlertCircle className="w-4 h-4" />}
      </div>
      <Handle
        type="source"
        position={Position.Right}
        className={`!w-3 !h-3 !border-2 !border-white ${
          hasErrors
            ? '!bg-red-600 dark:!bg-red-500'
            : '!bg-emerald-700 dark:!bg-emerald-600'
        }`}
        data-testid="handle-source-start"
      />
    </div>
  );
}

export default memo(StartNode);
