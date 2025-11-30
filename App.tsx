import React, { useState, useRef, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Header from './components/Header';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import { Message, Role } from './types';
import { MODELS, INITIAL_GREETING } from './constants';
import { streamGeminiResponse } from './services/geminiService';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: Role.MODEL,
      content: INITIAL_GREETING
    }
  ]);
  const [selectedModel, setSelectedModel] = useState<string>(MODELS[0].modelName);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = {
      id: uuidv4(),
      role: Role.USER,
      content: text
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

    const botMessageId = uuidv4();
    // Placeholder for bot message
    setMessages(prev => [
      ...prev,
      { id: botMessageId, role: Role.MODEL, content: '', isStreaming: true }
    ]);

    try {
      let accumulatedText = '';
      
      await streamGeminiResponse(newMessages, selectedModel, (chunk) => {
        accumulatedText += chunk;
        setMessages(prev => prev.map(msg => 
          msg.id === botMessageId 
            ? { ...msg, content: accumulatedText }
            : msg
        ));
      });
      
      // Finalize message
      setMessages(prev => prev.map(msg => 
        msg.id === botMessageId 
          ? { ...msg, isStreaming: false }
          : msg
      ));

    } catch (error) {
      console.error(error);
      setMessages(prev => [
        ...prev,
        { 
          id: uuidv4(), 
          role: Role.MODEL, 
          content: 'Произошла ошибка при подключении к Gemini API. Проверьте API Key и повторите попытку.' 
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0f172a] text-slate-200 font-sans">
      <Header 
        selectedModel={selectedModel} 
        onModelChange={setSelectedModel} 
      />

      <main className="flex-1 w-full max-w-4xl mx-auto flex flex-col">
        <div className="flex-1 p-4 md:p-6 overflow-y-auto min-h-0">
          <div className="space-y-2">
             {messages.length === 1 && (
               <div className="mb-8 p-6 border border-dashed border-slate-700 rounded-xl bg-slate-900/50">
                 <h2 className="text-xl font-bold text-pug-400 mb-2">Советы по использованию</h2>
                 <ul className="list-disc list-inside space-y-2 text-slate-400 text-sm">
                   <li>Вставьте <strong>HTML код</strong>, чтобы конвертировать его в Pug.</li>
                   <li>Попросите создать <strong>mixin</strong> для навигации или кнопок.</li>
                   <li>Спросите, как использовать циклы <code>each</code> или условия <code>if/else</code>.</li>
                   <li>Попросите оптимизировать существующий Pug код.</li>
                 </ul>
               </div>
             )}
             
            {messages.map(msg => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <ChatInput onSend={handleSendMessage} disabled={isLoading} />
      </main>
    </div>
  );
};

export default App;
