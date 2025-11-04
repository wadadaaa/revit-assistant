// components/ChatMessage.tsx
interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
}

export function ChatMessage({ role, content }: ChatMessageProps) {
  return (
    <div
      className={`p-4 rounded-lg ${
        role === 'user' ? 'bg-blue-100 ml-12' : 'bg-gray-100 mr-12'
      }`}
    >
      <div className="font-semibold mb-1 text-sm text-gray-600">
        {role === 'user' ? 'You' : '🎬 CineMatch AI'}
      </div>
      <div className="whitespace-pre-wrap text-gray-800">{content}</div>
    </div>
  );
}
