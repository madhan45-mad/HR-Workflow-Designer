import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { ClipboardList, User, Calendar, AlertCircle } from 'lucide-react';
import type { TaskNodeData } from '@/lib/workflow-types';

interface TaskNodeProps extends NodeProps<TaskNodeData & { errors?: string[] }> {}

function TaskNode({ data, selected }: TaskNodeProps) {
  const hasErrors = (data.errors || []).length > 0;

  return (
    <div
      className={`
        min-w-48 p-4 rounded-lg
        transition-all duration-150
        ${
          hasErrors
            ? 'bg-red-50 dark:bg-red-900/20 border-2 border-red-500 dark:border-red-600 shadow-sm'
            : 'bg-white dark:bg-card border-2 border-blue-200 dark:border-blue-800 shadow-sm'
        }
        ${selected && !hasErrors ? 'ring-2 ring-ring ring-offset-2 ring-offset-background border-blue-500 dark:border-blue-400' : ''}
      `}
      data-testid="node-task"
    >
      <Handle
        type="target"
        position={Position.Left}
        className={`!w-3 !h-3 !border-2 !border-white ${
          hasErrors ? '!bg-red-500 dark:!bg-red-600' : '!bg-blue-500'
        }`}
        data-testid="handle-target-task"
      />
      
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-md ${
          hasErrors
            ? 'bg-red-200 dark:bg-red-900/50'
            : 'bg-blue-100 dark:bg-blue-900/50'
        }`}>
          <ClipboardList className={`w-4 h-4 ${
            hasErrors
              ? 'text-red-600 dark:text-red-400'
              : 'text-blue-600 dark:text-blue-400'
          }`} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-foreground truncate">{data.title}</h4>
          {data.description && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{data.description}</p>
          )}
          <div className="flex flex-wrap items-center gap-2 mt-2">
            {data.assignee && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <User className="w-3 h-3" />
                <span>{data.assignee}</span>
              </div>
            )}
            {data.dueDate && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                <span>{data.dueDate}</span>
              </div>
            )}
          </div>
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
          hasErrors ? '!bg-red-500 dark:!bg-red-600' : '!bg-blue-500'
        }`}
        data-testid="handle-source-task"
      />
    </div>
  );
}

export default memo(TaskNode);
