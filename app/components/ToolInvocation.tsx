// components/ToolInvocation.tsx
'use client';

import { useState } from 'react';

interface ToolInvocationProps {
  toolName: string;
  args: any;
  result?: any;
  state: 'call' | 'output-available';
}

// Tool name to display name mapping
const toolNames: Record<string, string> = {
  'searchRevitHelp': 'Searching documentation',
  'findWorkflowSolutions': 'Finding workflows',
  'getBestPractices': 'Getting best practices',
  'troubleshootIssues': 'Troubleshooting',
};

// Tool icons
const toolIcons: Record<string, string> = {
  'searchRevitHelp': '📚',
  'findWorkflowSolutions': '🔄',
  'getBestPractices': '⭐',
  'troubleshootIssues': '🔧',
};

export function ToolInvocation({ toolName, args, result, state }: ToolInvocationProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const displayName = toolNames[toolName] || toolName;
  const icon = toolIcons[toolName] || '🔧';

  return (
    <div className="mb-4 max-w-3xl">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">{icon}</span>
            <span className="text-sm font-medium text-blue-900">
              {displayName}
            </span>
            {state === 'output-available' && (
              <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">
                ✓ Complete
              </span>
            )}
            {state === 'call' && (
              <span className="bg-amber-100 text-amber-700 text-xs font-medium px-2 py-1 rounded-full animate-pulse">
                ⏳ Running
              </span>
            )}
          </div>

          {state === 'output-available' && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-xs text-blue-600 hover:text-blue-800 font-medium bg-white px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
            >
              {isExpanded ? '▼ Hide details' : '▶ Show details'}
            </button>
          )}
        </div>

        <div className="text-sm text-gray-700">
          <span className="font-medium text-gray-600">Query:</span>
          <span className="ml-2 italic">
            &quot;{args?.query || args?.task || args?.topic || args?.problem || (args ? JSON.stringify(args) : 'N/A')}&quot;
          </span>
        </div>

        {isExpanded && state === 'output-available' && result && (
          <div className="mt-3 pt-3 border-t border-blue-200">
            <div className="text-xs">
              <div className="font-medium text-gray-700 mb-2">Technical details</div>
              <div className="bg-white p-3 rounded-lg border border-gray-200 max-h-64 overflow-y-auto">
                <pre className="whitespace-pre-wrap font-mono text-xs text-gray-600">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
