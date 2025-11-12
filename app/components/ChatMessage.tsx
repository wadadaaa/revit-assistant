// components/ChatMessage.tsx
'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface ChatMessageProps {
  role: string;
  content: string;
}

export function ChatMessage({ role, content }: ChatMessageProps) {
  const isUser = role === 'user';

  return (
    <div className={`mb-6 flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-3xl ${isUser ? 'w-full' : 'w-full'}`}>
        {!isUser && (
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white text-xs font-semibold">
              R
            </div>
            <span className="text-xs font-medium text-gray-500">Revit Assistant</span>
          </div>
        )}

        <div className={`${isUser ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200'} rounded-2xl px-5 py-4 shadow-sm`}>
          <div className={`prose prose-sm max-w-none ${isUser ? 'prose-invert' : ''}`}>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                // Headings
                h1: ({node, ...props}) => <h1 className={`text-2xl font-semibold mt-4 mb-3 ${isUser ? 'text-white' : 'text-gray-900'}`} {...props} />,
                h2: ({node, ...props}) => <h2 className={`text-xl font-semibold mt-3 mb-2 ${isUser ? 'text-white' : 'text-gray-900'}`} {...props} />,
                h3: ({node, ...props}) => <h3 className={`text-lg font-semibold mt-2 mb-1 ${isUser ? 'text-white' : 'text-gray-900'}`} {...props} />,
                h4: ({node, ...props}) => <h4 className={`text-base font-semibold mt-2 mb-1 ${isUser ? 'text-white' : 'text-gray-900'}`} {...props} />,

                // Lists
                ul: ({node, ...props}) => <ul className={`list-disc my-3 space-y-1 pl-5 ${isUser ? 'text-white marker:text-white' : 'text-gray-700 marker:text-gray-400'}`} {...props} />,
                ol: ({node, ...props}) => <ol className={`list-decimal my-3 space-y-1 pl-5 ${isUser ? 'text-white marker:text-white' : 'text-gray-700 marker:text-gray-400'}`} {...props} />,
                li: ({node, ...props}) => <li className="leading-relaxed" {...props} />,

                // Text formatting
                strong: ({node, ...props}) => <strong className={`font-semibold ${isUser ? 'text-white' : 'text-gray-900'}`} {...props} />,
                em: ({node, ...props}) => <em className={isUser ? 'text-white' : 'text-gray-700'} {...props} />,

                // Links
                a: ({node, ...props}) => (
                  <a
                    className={`underline hover:no-underline ${isUser ? 'text-white hover:text-blue-100' : 'text-blue-600 hover:text-blue-700'}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    {...props}
                  />
                ),

                // Code
                code: ({node, inline, ...props}: any) =>
                  inline ? (
                    <code className={`px-1.5 py-0.5 rounded font-mono text-sm ${isUser ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-800'}`} {...props} />
                  ) : (
                    <code className={`block p-4 rounded-lg font-mono text-sm my-3 overflow-x-auto ${isUser ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-800'}`} {...props} />
                  ),

                // Paragraphs
                p: ({node, ...props}) => <p className={`my-2 leading-relaxed ${isUser ? 'text-white' : 'text-gray-700'}`} {...props} />,

                // Blockquotes
                blockquote: ({node, ...props}) => (
                  <blockquote className={`border-l-4 pl-4 my-3 italic ${isUser ? 'border-white text-white' : 'border-blue-500 text-gray-600'}`} {...props} />
                ),

                // Horizontal rule
                hr: ({node, ...props}) => <hr className={`my-4 ${isUser ? 'border-white' : 'border-gray-200'}`} {...props} />,
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        </div>

        {isUser && (
          <div className="flex items-center gap-2 mt-2 justify-end">
            <span className="text-xs font-medium text-gray-500">You</span>
          </div>
        )}
      </div>
    </div>
  );
}
