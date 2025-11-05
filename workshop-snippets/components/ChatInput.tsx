// components/ChatInput.tsx
interface ChatInputProps {
  value: string;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onChange?: (e: React.FormEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function ChatInput({ value, onSubmit, onChange, disabled, placeholder }: ChatInputProps) {
  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder || 'Ask about movies...'}
        className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:bg-gray-100 text-gray-900"
        disabled={disabled}
      />
      <button
        type="submit"
        disabled={disabled}
        className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
      >
        Send
      </button>
    </form>
  );
}
