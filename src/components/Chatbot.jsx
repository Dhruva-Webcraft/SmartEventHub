import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { getChatbotResponse } from '../utils/chatbotRules';

function formatMessage(text) {
  // Convert **bold** and line breaks for display
  return text.split('\n').map((line, i) => {
    const parts = line.split(/\*\*(.*?)\*\*/g);
    return (
      <span key={i}>
        {parts.map((part, j) =>
          j % 2 === 1
            ? <strong key={j} className="font-semibold text-gray-900 dark:text-white">{part}</strong>
            : <span key={j}>{part}</span>
        )}
        {i < text.split('\n').length - 1 && <br />}
      </span>
    );
  });
}

const quickPrompts = [
  "What events are happening?",
  "How do I register?",
  "Show featured events",
  "When is TechFest?",
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'bot',
      text: "👋 Hi! I'm your **Event Assistant**. Ask me anything about upcoming events, registration, venues, or organizers!",
    }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
      inputRef.current?.focus();
    }
  }, [messages, open]);

  const sendMessage = async (text) => {
    const msgText = text || input.trim();
    if (!msgText) return;
    setInput('');

    const userMsg = { id: Date.now(), role: 'user', text: msgText };
    setMessages(prev => [...prev, userMsg]);
    setTyping(true);

    // Simulate thinking delay
    await new Promise(r => setTimeout(r, 600 + Math.random() * 400));

    const response = getChatbotResponse(msgText);
    setMessages(prev => [...prev, { id: Date.now() + 1, role: 'bot', text: response }]);
    setTyping(false);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(v => !v)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl shadow-2xl transition-all duration-300 flex items-center justify-center ${
          open
            ? 'bg-gray-700 dark:bg-gray-600 rotate-0 scale-95'
            : 'bg-gradient-to-br from-brand-500 to-accent-500 hover:scale-110 animate-float shadow-brand-500/40'
        }`}
        aria-label="Toggle chatbot"
      >
        {open
          ? <X size={22} className="text-white" />
          : <MessageCircle size={22} className="text-white" />
        }
        {!open && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white dark:border-surface-dark animate-pulse" />
        )}
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 h-[520px] glass-card rounded-2xl flex flex-col overflow-hidden shadow-2xl shadow-black/20 animate-slide-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-brand-500 to-accent-500 p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <Bot size={20} className="text-white" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-sm">Event Assistant</h4>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-white/70 text-xs font-mono">Online</span>
              </div>
            </div>
            <Sparkles size={16} className="text-white/60 ml-auto" />
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-message flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center ${
                  msg.role === 'bot'
                    ? 'bg-gradient-to-br from-brand-500/20 to-accent-500/20 border border-brand-500/20'
                    : 'bg-gray-100 dark:bg-white/10'
                }`}>
                  {msg.role === 'bot'
                    ? <Bot size={14} className="text-brand-500" />
                    : <User size={14} className="text-gray-500" />
                  }
                </div>
                <div className={`max-w-[85%] px-3 py-2.5 rounded-xl text-xs leading-relaxed ${
                  msg.role === 'bot'
                    ? 'bg-white/80 dark:bg-white/5 border border-white/60 dark:border-white/10 text-gray-700 dark:text-gray-300'
                    : 'bg-gradient-to-r from-brand-500 to-accent-500 text-white'
                }`}>
                  {formatMessage(msg.text)}
                </div>
              </div>
            ))}

            {typing && (
              <div className="chat-message flex gap-2">
                <div className="w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-brand-500/20 to-accent-500/20 border border-brand-500/20">
                  <Bot size={14} className="text-brand-500" />
                </div>
                <div className="px-3 py-3 rounded-xl bg-white/80 dark:bg-white/5 border border-white/60 dark:border-white/10 flex items-center gap-1">
                  {[0, 1, 2].map(i => (
                    <div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-bounce"
                      style={{ animationDelay: `${i * 150}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick prompts */}
          {messages.length <= 2 && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {quickPrompts.map(p => (
                <button
                  key={p}
                  onClick={() => sendMessage(p)}
                  className="text-xs px-2.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-500 hover:bg-brand-500/20 transition-colors duration-200 font-mono"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-3 border-t border-white/20 dark:border-white/10 flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask me anything..."
              className="flex-1 px-3 py-2 text-xs rounded-xl bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-400 text-gray-800 dark:text-gray-200 placeholder-gray-400 transition-all"
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || typing}
              className="w-9 h-9 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 flex items-center justify-center hover:scale-105 transition-all duration-200 disabled:opacity-40 disabled:scale-100 flex-shrink-0 shadow-lg shadow-brand-500/30"
            >
              <Send size={14} className="text-white" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
