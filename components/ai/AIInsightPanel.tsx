'use client';

import * as React from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { useTenantStore } from '@/store/useTenantStore';
import { motion } from 'framer-motion';
import { Brain, Send, Bot, User, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';

export function AIInsightPanel({ dataContext }: { dataContext: any[] }) {
  const { department, themeClass } = useTenantStore();
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const [input, setInput] = React.useState('');
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
      body: { activeDataContext: dataContext, department },
    }),
  });
  const isLoading = status === 'submitted' || status === 'streaming';
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ parts: [{ type: 'text', text: input }] });
    setInput('');
  };

  React.useEffect(() => {
    console.log("MESSAGES STATE: ", JSON.stringify(messages, null, 2));
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <motion.div
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className={cn("w-full border border-white/10 rounded-xl bg-black/60 backdrop-blur-2xl flex flex-col h-full overflow-hidden shadow-2xl", themeClass)}
    >
      <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-[var(--tenant-accent)]" />
          <h3 className="font-semibold text-white tracking-tight">Gemini Analyst</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold text-green-500 tracking-wider">Online</span>
          <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 flex flex-col custom-scrollbar bg-black/40">
        {messages.length === 0 && (
          <div className="m-auto text-center flex flex-col items-center justify-center text-gray-400 opacity-60">
            <Sparkles className="w-10 h-10 mb-4 text-[var(--tenant-accent)] opacity-50" />
            <p className="text-sm">Hi! Ask me anything about the<br />current dataset in view.</p>
          </div>
        )}

        {messages.map(m => (
          <div key={m.id} className={cn("flex gap-3", m.role === 'user' ? "flex-row-reverse" : "flex-row")}>
            <div className={cn("w-8 h-8 rounded-full flex flex-shrink-0 items-center justify-center shadow-lg", m.role === 'user' ? "bg-white/10" : "bg-[var(--tenant-accent)]/20 text-[var(--tenant-accent)] border border-[var(--tenant-accent)]/30")}>
              {m.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={cn(
                'px-4 py-3 rounded-2xl text-sm max-w-[80%] leading-relaxed shadow-sm',
                m.role === 'user'
                  ? 'bg-white/10 text-white rounded-tr-sm border border-white/5'
                  : 'bg-white/[0.03] border border-white/10 text-gray-200 rounded-tl-sm prose prose-invert prose-sm'
              )}
            >
              {m.parts ? (
                m.parts.map((part, index) => {
                  if (part.type === 'text') {
                    return m.role === 'user' ? (
                      <span key={index}>{part.text}</span>
                    ) : (
                      <ReactMarkdown key={index}>{part.text}</ReactMarkdown>
                    );
                  }
                  return null;
                })
              ) : null}
            </div>
          </div>
        ))}

        {isLoading && messages[messages.length - 1]?.role === 'user' && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[var(--tenant-accent)]/20 text-[var(--tenant-accent)] border border-[var(--tenant-accent)]/30">
              <Bot className="w-4 h-4 animate-bounce" />
            </div>
            <div className="px-4 py-3 rounded-2xl text-sm bg-white/[0.03] border border-white/10 text-gray-400 rounded-tl-sm flex items-center gap-2">
              <span className="animate-pulse">Analyzing dataset</span>
              <span className="flex gap-0.5">
                <span className="w-1 h-1 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1 h-1 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1 h-1 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t border-white/10 bg-white/[0.01]">
        <div className="relative">
          <input
            value={input}
            onChange={handleInputChange}
            placeholder="Ask e.g. 'Compare last 5 years'..."
            className="w-full bg-black/50 border border-white/10 rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[var(--tenant-accent)] transition-all text-white placeholder:text-gray-500 shadow-inner"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </motion.div>
  );
}
