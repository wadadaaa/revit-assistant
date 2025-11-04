// components/LoadingIndicator.tsx
export function LoadingIndicator({ message = 'Processing...' }: { message?: string }) {
  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded mr-12">
      <div className="flex items-center gap-2">
        <div className="animate-spin h-4 w-4 border-2 border-yellow-500 border-t-transparent rounded-full"></div>
        <span className="text-yellow-700 text-sm">{message}</span>
      </div>
    </div>
  );
}
