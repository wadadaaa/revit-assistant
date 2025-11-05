// app/page.tsx - Chat Interface (Module 1.3)
'use client';

import { useChat } from '@ai-sdk/react';
import { ChatMessage } from '@/components/ChatMessage';
import { ChatInput } from '@/components/ChatInput';
import { LoadingIndicator } from '@/components/LoadingIndicator';
import { useState } from 'react';

export default function Home() {
  const [input, setInput] = useState('');
  const { messages, sendMessage, status } = useChat();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await sendMessage({ text: input });
    setInput('');  // Clear input after sending
  };

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto p-4 bg-gradient-to-b from-purple-50 to-white">
      <div className="text-center mb-6">
        <h1 className="text-4xl font-bold text-purple-600 mb-2">🎬 CineMatch AI</h1>
        <p className="text-gray-600">Your intelligent movie & TV companion</p>
      </div>

      {/* Messages Display */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-12">
            <p className="text-lg mb-4">👋 Hi! I'm CineMatch AI!</p>
            <p className="text-sm">Ask me about movies, get recommendations, or discuss your favorites!</p>
            <div className="mt-6 text-sm text-gray-400">
              <p>Try: "Recommend a sci-fi movie like Interstellar"</p>
              <p>Try: "What's a good comedy for movie night?"</p>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div key={message.id}>
            {message.parts.map((part) =>
              part.type === 'text' ? (
                <ChatMessage
                  key={message.id}
                  role={message.role}
                  content={part.text}
                />
              ) : null
            )}
          </div>
        ))}

        {status === 'submitted' && <LoadingIndicator message="CineMatch is thinking..." />}
        {status === 'error' && <p className="text-red-500">An error occurred. Please try again.</p>}
      </div>

      {/* Input Form */}
      <ChatInput
        value={input}
        onChange={(e) => setInput(e.currentTarget.value)}
        onSubmit={handleSubmit}
        disabled={status === 'submitted'}
        placeholder="Ask about movies, TV shows, or get recommendations..."
      />
    </div>
  );
}
