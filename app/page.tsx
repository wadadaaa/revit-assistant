// app/page.tsx - Revit Assistant Agent for BIM Users
'use client';

import { UIMessage, useChat } from '@ai-sdk/react';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { ToolInvocation } from './components/ToolInvocation';
import { LoadingIndicator } from './components/LoadingIndicator';
import { ConfirmDialog } from './components/ConfirmDialog';
import { DefaultChatTransport } from 'ai';
import { useState } from 'react';

export default function Home() {
  const [input, setInput] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/agent',
    })
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await sendMessage({ text: input });
    setInput('');
  };

  const handleNewChat = () => {
    if (messages.length > 0) {
      setShowConfirm(true);
    }
  };

  const confirmNewChat = () => {
    setShowConfirm(false);
    window.location.reload();
  };

  const cancelNewChat = () => {
    setShowConfirm(false);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white text-xl font-semibold shadow-sm">
              R
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                Revit Assistant
              </h1>
              <p className="text-xs text-gray-500">
                AI-powered BIM support
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {messages.length > 0 && (
              <button
                onClick={handleNewChat}
                className="text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 font-medium px-4 py-2 rounded-lg transition-colors"
                title="Start new conversation"
              >
                New chat
              </button>
            )}
            <span className="text-xs text-green-600 bg-green-50 px-3 py-1.5 rounded-full font-medium">
              ● Online
            </span>
          </div>
        </div>
      </div>

      {/* Messages Display */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-6 py-8">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center min-h-full py-12">
              <div className="mb-12 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center text-white text-4xl font-semibold mb-6 mx-auto shadow-lg">
                  R
                </div>
                <h2 className="text-4xl font-semibold text-gray-900 mb-3">
                  How can I help you today?
                </h2>
                <p className="text-gray-500 text-lg">
                  Ask me anything about Revit, BIM, modeling, or workflows
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl w-full mb-8">
                <button
                  onClick={() => setInput("How do I create curtain walls with custom patterns?")}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-500 hover:shadow-md transition-all text-left group"
                >
                  <div className="text-2xl mb-2">🏗️</div>
                  <div className="font-semibold text-gray-900 mb-1">Modeling</div>
                  <div className="text-sm text-gray-500">Create curtain walls with custom patterns</div>
                </button>

                <button
                  onClick={() => setInput("What's the best way to create a parametric family?")}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-500 hover:shadow-md transition-all text-left group"
                >
                  <div className="text-2xl mb-2">🔧</div>
                  <div className="font-semibold text-gray-900 mb-1">Families</div>
                  <div className="text-sm text-gray-500">Build parametric family components</div>
                </button>

                <button
                  onClick={() => setInput("How can I automatically number my sheets?")}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-500 hover:shadow-md transition-all text-left group"
                >
                  <div className="text-2xl mb-2">📋</div>
                  <div className="font-semibold text-gray-900 mb-1">Documentation</div>
                  <div className="text-sm text-gray-500">Automate sheet numbering systems</div>
                </button>

                <button
                  onClick={() => setInput("Why is my Revit model running slow?")}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-500 hover:shadow-md transition-all text-left group"
                >
                  <div className="text-2xl mb-2">⚡</div>
                  <div className="font-semibold text-gray-900 mb-1">Performance</div>
                  <div className="text-sm text-gray-500">Optimize model performance</div>
                </button>
              </div>

              <div className="text-center">
                <span className="text-xs text-gray-400 bg-white px-4 py-2 rounded-full border border-gray-200">
                  Powered by GPT-4o
                </span>
              </div>
            </div>
          )}

        {messages.map((message: UIMessage) => (
          <div key={message.id}>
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
                const toolPart = part as any;

                return (
                  <ToolInvocation
                    key={idx}
                    toolName={toolPart.type.replace('tool-', '')}
                    args={toolPart.input}
                    result={toolPart.output}
                    state={toolPart.state === 'output-available' ? 'output-available' : 'call'}
                  />
                );
              }

              return null;
            })}
          </div>
        ))}

          {status === 'submitted' && (
            <LoadingIndicator message="SEARCHING..." />
          )}
          {status === 'error' && (
            <div className="bg-[#ff4000] border-4 border-white p-6 text-white">
              <div className="font-black uppercase text-xl">ERROR</div>
              <div className="font-bold">AN ERROR OCCURRED. TRY AGAIN.</div>
            </div>
          )}
        </div>
      </div>

      {/* Input Form */}
      <div className="bg-white border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <ChatInput
            value={input}
            onChange={(e) => setInput(e.currentTarget.value)}
            onSubmit={handleSubmit}
            disabled={status === 'submitted'}
            placeholder="Ask about Revit, BIM, or modeling..."
          />
        </div>
      </div>

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={showConfirm}
        title="Start a new chat?"
        message="Current conversation will be cleared."
        onConfirm={confirmNewChat}
        onCancel={cancelNewChat}
        confirmText="OK"
        cancelText="Cancel"
      />
    </div>
  );
}
