import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, ExamResult } from '../types';
import { generateCoachingAdvice } from '../services/geminiService';
import { Send, Bot, User, Loader2, Sparkles, Lightbulb, TrendingUp, ChevronLeft } from 'lucide-react';

interface AICoachProps {
  examResults: ExamResult[];
  goals: string[];
}

export const AICoach: React.FC<AICoachProps> = ({ examResults, goals }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: 'Selam! Ben senin yapay zeka çalışma koçunum. Hedeflerine ulaşman için buradayım. Bugün nasıl hissediyorsun?',
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async (text: string = inputText) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    // Simulate network delay for UX
    setTimeout(scrollToBottom, 100);

    const advice = await generateCoachingAdvice(userMsg.text, examResults, goals);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: advice,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);
  };

  const handleQuickAction = (action: string) => {
      let prompt = "";
      switch(action) {
          case 'motivation': prompt = "Bana çalışma isteği uyandıracak çok güçlü, kısa ve vurucu bir motivasyon konuşması yap."; break;
          case 'analysis': prompt = "Son denemelerime bakarak zayıf olduğum noktaları tek cümleyle özetle ve bir çözüm öner."; break;
          case 'plan': prompt = "Bugün için bana 3 maddelik, uygulanabilir basit bir çalışma planı ver."; break;
      }
      handleSend(prompt);
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      
      {/* Header - Glassmorphism */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center shadow-lg shadow-indigo-200">
                <Bot className="text-white w-6 h-6" />
            </div>
            <div>
                <h2 className="text-slate-800 font-bold text-lg leading-tight">AI Koç</h2>
                <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    <p className="text-slate-400 text-xs font-medium">Aktif</p>
                </div>
            </div>
        </div>
      </div>

      {/* Messages Area - Scrollable */}
      <div className="flex-1 overflow-y-auto px-4 pt-24 pb-32 space-y-6 no-scrollbar">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
          >
            <div
              className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm mt-auto ${msg.role === 'user' ? 'bg-slate-200' : 'bg-indigo-100 text-indigo-600'}`}>
                {msg.role === 'user' ? <User size={16} className="text-slate-500" /> : <Bot size={16} />}
              </div>
              
              <div
                className={`px-5 py-3 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-none'
                    : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
           <div className="flex justify-start animate-pulse">
             <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-none border border-slate-100 shadow-sm flex items-center gap-2 ml-11">
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area - Fixed Bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-slate-100 p-4 pb-24 z-20">
        
        {/* Quick Actions */}
        {messages.length < 5 && !isLoading && (
            <div className="flex gap-2 overflow-x-auto pb-3 no-scrollbar mb-1">
                <button onClick={() => handleQuickAction('motivation')} className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-xs font-bold text-indigo-600 hover:bg-indigo-100 transition-colors">
                    <Sparkles size={12} /> Motivasyon
                </button>
                <button onClick={() => handleQuickAction('analysis')} className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-xs font-bold text-indigo-600 hover:bg-indigo-100 transition-colors">
                    <TrendingUp size={12} /> Analiz
                </button>
                <button onClick={() => handleQuickAction('plan')} className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-xs font-bold text-indigo-600 hover:bg-indigo-100 transition-colors">
                    <Lightbulb size={12} /> Plan
                </button>
            </div>
        )}

        <div className="flex gap-2 items-center bg-slate-100 rounded-full px-4 py-2 border border-slate-200 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Bir şeyler yaz..."
            className="flex-1 bg-transparent border-0 text-slate-800 placeholder-slate-400 text-sm outline-none h-8"
            disabled={isLoading}
          />
          <button
            onClick={() => handleSend()}
            disabled={isLoading || !inputText.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white p-2 rounded-full transition-all shadow-md flex items-center justify-center w-8 h-8"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};