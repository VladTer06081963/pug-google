import React, { useState, useRef, useEffect } from 'react';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend, disabled }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input);
      setInput('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [input]);

  return (
    <div className="w-full max-w-4xl mx-auto p-4 bg-slate-900/80 backdrop-blur-sm border-t border-slate-800 sticky bottom-0 z-10">
      <form onSubmit={handleSubmit} className="relative flex items-end gap-2 bg-slate-800 rounded-xl p-2 border border-slate-700 focus-within:border-pug-500 focus-within:ring-1 focus-within:ring-pug-500 transition-all">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Спросите о Pug или вставьте HTML для конвертации..."
          className="w-full bg-transparent text-slate-200 placeholder-slate-500 text-sm md:text-base p-3 focus:outline-none resize-none max-h-48 rounded-lg font-mono"
          rows={1}
          disabled={disabled}
        />
        <button
          type="submit"
          disabled={!input.trim() || disabled}
          className={`
            p-3 rounded-lg mb-0.5 transition-all
            ${!input.trim() || disabled 
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
              : 'bg-pug-600 text-white hover:bg-pug-500 shadow-lg shadow-pug-900/20 active:scale-95'}
          `}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
          </svg>
        </button>
      </form>
      <div className="text-center mt-2">
        <p className="text-xs text-slate-500">
          Используется Google Gemini API. Агент может допускать ошибки.
        </p>
      </div>
    </div>
  );
};

export default ChatInput;
