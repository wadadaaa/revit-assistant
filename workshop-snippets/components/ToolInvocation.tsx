// components/ToolInvocation.tsx
interface ToolInvocationProps {
  toolName: string;
  args: any;
  result?: any;
  state: 'call' | 'result';
}

export function ToolInvocation({ toolName, args, result, state }: ToolInvocationProps) {
  return (
    <div className="bg-purple-50 border-l-4 border-purple-500 p-3 rounded mr-12 mb-2">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-purple-700 font-medium text-sm">
          🔧 {toolName}
        </span>
        {state === 'result' && (
          <span className="text-green-600 text-xs">✓ Complete</span>
        )}
        {state === 'call' && (
          <span className="text-yellow-600 text-xs animate-pulse">⏳ Running...</span>
        )}
      </div>

      <div className="text-xs text-gray-600 mb-1">
        <strong>Input:</strong> {JSON.stringify(args, null, 2)}
      </div>

      {state === 'result' && result && (
        <div className="text-xs text-gray-600">
          <strong>Output:</strong> Found {result.results?.length || 0} results
        </div>
      )}
    </div>
  );
}
