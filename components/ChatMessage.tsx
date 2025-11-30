import React from 'react';
import { Message, Role } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === Role.USER;

  // Basic Markdown parser for code blocks
  const renderContent = (content: string) => {
    const parts = content.split(/(```[\s\S]*?```)/g);
    return parts.map((part, index) => {
      if (part.startsWith('```') && part.endsWith('```')) {
        // Extract language and code
        const match = part.match(/```(\w+)?\n([\s\S]*?)```/);
        const language = match ? match[1] || 'text' : 'text';
        const code = match ? match[2] : part.slice(3, -3);

        return (
          <div key={index} className="my-4 rounded-lg overflow-hidden border border-slate-700 bg-[#0d1117]">
            <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
              <span className="text-xs font-mono text-slate-400 uppercase">{language}</span>
              <button 
                onClick={() => navigator.clipboard.writeText(code)}
                className="text-xs text-pug-400 hover:text-pug-300 transition-colors"
              >
                Copy
              </button>
            </div>
            <pre className="p-4 overflow-x-auto text-sm font-mono leading-relaxed text-slate-200">
              <code>{code}</code>
            </pre>
          </div>
        );
      }
      
      // Render text with basic bolding support
      const textParts = part.split(/(\*\*.*?\*\*)/g);
      return (
        <span key={index} className="whitespace-pre-wrap">
          {textParts.map((t, i) => {
             if (t.startsWith('**') && t.endsWith('**')) {
                 return <strong key={i} className="text-pug-200">{t.slice(2, -2)}</strong>
             }
             return t;
          })}
        </span>
      );
    });
  };

  return (
    <div className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div 
        className={`
          max-w-[85%] md:max-w-[75%] rounded-2xl px-5 py-4 shadow-lg
          ${isUser 
            ? 'bg-pug-600 text-white rounded-br-none' 
            : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700'}
        `}
      >
        <div className="flex items-center gap-2 mb-2 opacity-75">
            <div className={`w-2 h-2 rounded-full ${isUser ? 'bg-white' : 'bg-pug-500'}`}></div>
            <span className="text-xs font-bold uppercase tracking-wider">
                {isUser ? 'Вы' : 'Pug Агент'}
            </span>
        </div>
        <div className="text-sm md:text-base leading-relaxed">
            {renderContent(message.content)}
        </div>
        {message.isStreaming && (
            <div className="mt-2 flex gap-1">
                <span className="w-1.5 h-1.5 bg-pug-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-pug-400 rounded-full animate-bounce delay-100"></span>
                <span className="w-1.5 h-1.5 bg-pug-400 rounded-full animate-bounce delay-200"></span>
            </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
