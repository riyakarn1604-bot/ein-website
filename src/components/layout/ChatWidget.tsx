import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
}

const BOT_REPLIES: Record<string, string> = {
  default: "Hi! I'm EIN Assistant. I can help you with your EIN application. How can I assist you today?",
  ein: "An EIN (Employer Identification Number) is a 9-digit tax ID assigned by the IRS to business entities. It's required for hiring employees, opening business bank accounts, and filing taxes.",
  time: "Processing times depend on your plan: Basic (5-7 days), Priority (2-3 days), and Premium (Same Day). We'll keep you updated throughout the process.",
  price: "Our plans start at $79 for Basic, $149 for Priority Processing, and $299 for Premium Support with same-day filing.",
  foreign: "Yes! We specialize in helping international applicants. You don't need an SSN to apply — we guide foreign nationals through the entire process.",
  document: "You'll need: a valid passport or government ID, and if available, your business registration documents. We'll guide you through each step.",
  help: "I can help with: EIN information, pricing plans, document requirements, processing times, or connect you with our support team.",
};

function getBotReply(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('ein') || lower.includes('employer')) return BOT_REPLIES.ein;
  if (lower.includes('time') || lower.includes('long') || lower.includes('fast')) return BOT_REPLIES.time;
  if (lower.includes('price') || lower.includes('cost') || lower.includes('fee') || lower.includes('plan')) return BOT_REPLIES.price;
  if (lower.includes('foreign') || lower.includes('international') || lower.includes('outside') || lower.includes('non-us')) return BOT_REPLIES.foreign;
  if (lower.includes('document') || lower.includes('passport') || lower.includes('id')) return BOT_REPLIES.document;
  if (lower.includes('help') || lower.includes('assist')) return BOT_REPLIES.help;
  return "Great question! Our team specializes in EIN applications for businesses worldwide. For detailed assistance, please use the contact form or start your application. Is there anything specific I can help with?";
}

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: BOT_REPLIES.default, isBot: true },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now(), text: input, isBot: false };
    const botMsg: Message = { id: Date.now() + 1, text: getBotReply(input), isBot: true };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTimeout(() => setMessages((prev) => [...prev, botMsg]), 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') sendMessage();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="chat-widget mb-4 w-80 bg-cream rounded-3xl shadow-premium border border-border overflow-hidden">
          {/* Header */}
          <div className="bg-coral p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gold flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">EIN Assistant</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse-soft" />
                  <span className="text-white/70 text-xs">Online 24/7</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="h-64 overflow-y-auto p-4 flex flex-col gap-3 scrollbar-hide">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.isBot ? 'justify-start' : 'justify-end'}`}
              >
                {msg.isBot && (
                  <div className="w-7 h-7 rounded-full bg-coral flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.isBot
                      ? 'bg-white border border-border text-primary rounded-tl-sm'
                      : 'bg-coral text-white rounded-tr-sm'
                  }`}
                >
                  {msg.text}
                </div>
                {!msg.isBot && (
                  <div className="w-7 h-7 rounded-full bg-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5 text-primary" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-border flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything..."
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-border bg-white text-sm text-primary placeholder-gray-400 focus:outline-none focus:border-coral transition-colors"
            />
            <button
              onClick={sendMessage}
              className="w-10 h-10 rounded-xl bg-coral flex items-center justify-center text-white hover:bg-coral-600 transition-all hover:scale-105 active:scale-95"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-2xl bg-coral shadow-glow flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all duration-300 relative"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold rounded-full flex items-center justify-center">
            <span className="text-primary text-xs font-bold">!</span>
          </span>
        )}
      </button>
    </div>
  );
};

export default ChatWidget;
