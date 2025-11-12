// components/LoadingIndicator.tsx
export function LoadingIndicator({ message = 'Thinking...' }: { message?: string }) {
  return (
    <div className="mb-6 flex justify-start">
      <div className="max-w-3xl w-full">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white text-xs font-semibold">
            R
          </div>
          <span className="text-xs font-medium text-gray-500">Revit Assistant</span>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl px-5 py-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
            <span className="text-sm text-gray-600">{message}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
