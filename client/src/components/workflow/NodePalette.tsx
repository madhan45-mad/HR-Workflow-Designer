import { Play, ClipboardList, UserCheck, Zap, Square } from 'lucide-react';
import type { NodeType } from '@/lib/workflow-types';
import { nodeTypeLabels, nodeTypeDescriptions } from '@/lib/workflow-types';

interface NodePaletteProps {
  onDragStart: (event: React.DragEvent, nodeType: NodeType) => void;
}

const nodeConfig: Array<{
  type: NodeType;
  icon: typeof Play;
  colorClass: string;
  bgClass: string;
}> = [
  { type: 'start', icon: Play, colorClass: 'text-emerald-600 dark:text-emerald-400', bgClass: 'bg-emerald-100 dark:bg-emerald-900/50' },
  { type: 'task', icon: ClipboardList, colorClass: 'text-blue-600 dark:text-blue-400', bgClass: 'bg-blue-100 dark:bg-blue-900/50' },
  { type: 'approval', icon: UserCheck, colorClass: 'text-amber-600 dark:text-amber-400', bgClass: 'bg-amber-100 dark:bg-amber-900/50' },
  { type: 'automated', icon: Zap, colorClass: 'text-purple-600 dark:text-purple-400', bgClass: 'bg-purple-100 dark:bg-purple-900/50' },
  { type: 'end', icon: Square, colorClass: 'text-rose-600 dark:text-rose-400', bgClass: 'bg-rose-100 dark:bg-rose-900/50' },
];

export default function NodePalette({ onDragStart }: NodePaletteProps) {
  return (
    <div className="w-64 border-r bg-muted/30 flex flex-col" data-testid="node-palette">
      <div className="p-4 border-b">
        <h2 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Node Types</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {nodeConfig.map(({ type, icon: Icon, colorClass, bgClass }) => (
          <div
            key={type}
            draggable
            onDragStart={(e) => onDragStart(e, type)}
            className="p-3 rounded-lg border bg-white dark:bg-card shadow-sm cursor-grab active:cursor-grabbing hover-elevate active-elevate-2 flex items-center gap-3"
            data-testid={`palette-node-${type}`}
          >
            <div className={`p-2 rounded-md ${bgClass}`}>
              <Icon className={`w-4 h-4 ${colorClass}`} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-foreground">{nodeTypeLabels[type]}</h3>
              <p className="text-xs text-muted-foreground">{nodeTypeDescriptions[type]}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-3 border-t">
        <p className="text-xs text-muted-foreground text-center">
          Drag nodes onto the canvas
        </p>
      </div>
    </div>
  );
}
