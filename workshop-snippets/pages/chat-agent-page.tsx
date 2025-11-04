// app/page.tsx - Agent with Tool Visualization (Module 3.3)
'use client';

import { useChat } from 'ai/react';
import { ChatMessage } from '@/components/ChatMessage';
import { ChatInput } from '@/components/ChatInput';
import { ToolInvocation } from '@/components/ToolInvocation';
import { LoadingIndicator } from '@/components/LoadingIndicator';

export default function Home() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat();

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

        {messages.map((message) => (
          <div key={message.id}>
            {/* Regular Message */}
            {message.content && (
              <ChatMessage role={message.role} content={message.content} />
            )}

            {/* Tool Invocations - Show what the agent is doing! */}
            {message.toolInvocations?.map((tool) => (
              <ToolInvocation
                key={tool.toolCallId}
                toolName={tool.toolName}
                args={tool.args}
                result={tool.result}
                state={tool.state}
              />
            ))}
          </div>
        ))}

        {isLoading && <LoadingIndicator message="Agent is working with TMDB API..." />}
      </div>

      <ChatInput
        value={input}
        onChange={handleInputChange}
        onSubmit={handleSubmit}
        disabled={isLoading}
        placeholder="Ask the agent to find movies..."
      />
    </div>
  );
}
