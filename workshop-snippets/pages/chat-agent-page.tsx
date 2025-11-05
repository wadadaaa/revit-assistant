// app/agent/page.tsx - Agent with Tool Visualization (Module 3.3)
'use client';

import { UIMessage, useChat } from '@ai-sdk/react';
import { ChatMessage } from '@/components/ChatMessage';
import { ChatInput } from '@/components/ChatInput';
import { ToolInvocation } from '@/components/ToolInvocation';
import { LoadingIndicator } from '@/components/LoadingIndicator';
import { DefaultChatTransport } from 'ai';
import { useState } from 'react';

export default function AgentPage() {
  const [input, setInput] = useState('');
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/agent',  // Points to our agent endpoint!
    })
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await sendMessage({ text: input });
    setInput('');  // Clear input after sending
  };

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto p-4 bg-gradient-to-b from-purple-50 to-white">
      <div className="text-center mb-6">
        <h1 className="text-4xl font-bold text-purple-600 mb-2">🤖 CineMatch Agent</h1>
        <p className="text-gray-600">AI agent with real TMDB API access</p>
      </div>

      <div className="flex-1 overflow-y-auto mb-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-12">
            <p className="text-lg mb-4">👋 Hi! I'm CineMatch Agent!</p>
            <p className="text-sm mb-2">I can autonomously search TMDB and find movies for you!</p>
            <div className="mt-6 text-sm text-gray-400 space-y-1">
              <p><strong>Try:</strong> "Find movies like Inception and tell me about them"</p>
              <p><strong>Try:</strong> "What's trending this week?"</p>
              <p><strong>Try:</strong> "Search for Pulp Fiction and recommend similar movies"</p>
            </div>
          </div>
        )}

        {messages.map((message: UIMessage) => (
          <div key={message.id}>
            {/* Render message parts */}
            {message.parts.map((part, idx) => {
              // Render text content
              if (part.type === 'text') {
                return (
                  <ChatMessage
                    key={idx}
                    role={message.role}
                    content={part.text}
                  />
                );
              }

              // Render tool invocations
              if (part.type.startsWith('tool-')) {
                // Type assertion to access tool-specific properties
                const toolPart = part as any;

                return (
                  <ToolInvocation
                    key={idx}
                    toolName={toolPart.type.replace('tool-', '')}  // Remove 'tool-' prefix
                    args={toolPart.input}                           // All input args
                    result={toolPart.output}                        // Tool output
                    state={toolPart.state === 'output-available' ? 'output-available' : 'call'}
                  />
                );
              }

              return null;
            })}
          </div>
        ))}

        {status === 'submitted' && <LoadingIndicator message="Agent is working with TMDB API..." />}
        {status === 'error' && <p className="text-red-500">An error occurred. Please try again.</p>}
      </div>

      <ChatInput
        value={input}
        onChange={(e) => setInput(e.currentTarget.value)}
        onSubmit={handleSubmit}
        disabled={status === 'submitted'}
        placeholder="Ask the agent to find movies..."
      />
    </div>
  );
}
