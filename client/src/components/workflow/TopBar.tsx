import { useState } from 'react';
import { GitBranch, Play, Download, Upload, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface TopBarProps {
  workflowName: string;
  onWorkflowNameChange: (name: string) => void;
  onTest: () => void;
  onExport: () => void;
  onImport: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function TopBar({
  workflowName,
  onWorkflowNameChange,
  onTest,
  onExport,
  onImport,
  isDark,
  onToggleTheme,
}: TopBarProps) {
  const [isEditing, setIsEditing] = useState(false);
  
  return (
    <header className="h-14 border-b bg-white dark:bg-background flex items-center justify-between px-4 gap-4" data-testid="top-bar">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-primary" />
          <span className="text-xl font-semibold text-foreground">HR Workflow</span>
        </div>
      </div>
      
      <div className="flex-1 flex justify-center max-w-md">
        {isEditing ? (
          <Input
            value={workflowName}
            onChange={(e) => onWorkflowNameChange(e.target.value)}
            onBlur={() => setIsEditing(false)}
            onKeyDown={(e) => e.key === 'Enter' && setIsEditing(false)}
            className="text-center max-w-xs"
            autoFocus
            data-testid="input-workflow-name"
          />
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="text-base font-medium text-foreground hover:text-primary transition-colors px-2 py-1 rounded-md hover-elevate"
            data-testid="button-edit-workflow-name"
          >
            {workflowName || 'Untitled Workflow'}
          </button>
        )}
      </div>
      
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={onImport} data-testid="button-import">
          <Upload className="w-4 h-4 mr-2" />
          Import
        </Button>
        <Button variant="outline" size="sm" onClick={onExport} data-testid="button-export">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
        <Button size="sm" onClick={onTest} data-testid="button-test-workflow">
          <Play className="w-4 h-4 mr-2" />
          Test Workflow
        </Button>
        <Button size="icon" variant="ghost" onClick={onToggleTheme} data-testid="button-toggle-theme">
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>
      </div>
    </header>
  );
}
