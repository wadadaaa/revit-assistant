// components/ChatInput.tsx
'use client';

interface ChatInputProps {
  value: string;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onChange?: (e: React.FormEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function ChatInput({ value, onSubmit, onChange, disabled, placeholder }: ChatInputProps) {
  return (
    <form onSubmit={onSubmit} className="relative">
      <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 shadow-sm focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
        <input
          value={value}
          onChange={onChange}
          placeholder={placeholder || 'Ask about Revit, BIM, or modeling...'}
          className="flex-1 bg-transparent text-gray-900 placeholder:text-gray-400 focus:outline-none text-base sm:text-base"
          disabled={disabled}
          autoComplete="off"
          style={{ fontSize: '16px' }}
        />

        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className="px-3 sm:px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors font-medium text-sm rounded-lg flex-shrink-0"
          title="Send message"
        >
          {disabled ? (
            <span className="flex items-center gap-1">
              <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </span>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          )}
        </button>
      </div>
    </form>
  );
}
