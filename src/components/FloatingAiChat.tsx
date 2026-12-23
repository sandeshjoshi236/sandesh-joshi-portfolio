import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Loader2,
  Mail,
  MessageCircle,
  MessageSquareText,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { CONTACT_INFO, PROFILE_PHOTO } from '../data/portfolioData';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const STARTER_QUESTIONS = [
  'Who is Sandesh Joshi?',
  'What projects has he built?',
  'What services does he offer?',
  'How can I contact him?',
];

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi! I'm Sandesh's portfolio assistant. Ask me anything about his skills, live projects, services, or how to get in touch.",
};

interface FloatingAiChatProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
}

export function FloatingAiChat({ open, onToggle, onClose }: FloatingAiChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 140);
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const sendQuestion = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyPayload = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        setError(
          data.error || 'Could not reach the assistant right now. Please try again shortly.',
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply as string,
        },
      ]);
    } catch {
      setError('Connection issue. Please check your network and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setInput('');
    setError(null);
    inputRef.current?.focus();
  };

  const showStarters = messages.length === 1 && !loading;

  return (
    <>
      {/* Chat Dialog Panel */}
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Ask about Sandesh Joshi"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-5 bottom-20 z-50 flex h-[min(520px,calc(100vh-7rem))] w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-900/15 dark:border-white/12 dark:bg-[#0B0F17] dark:shadow-black/60"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-zinc-200 bg-zinc-50/90 px-4 py-3 dark:border-white/[0.08] dark:bg-[#0F1521]">
              <div className="flex min-w-0 items-center gap-2.5">
                <img
                  src={PROFILE_PHOTO}
                  alt="Sandesh Joshi"
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 shrink-0 rounded-full border border-zinc-200 object-cover object-[50%_54%] dark:border-white/15"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-zinc-950 dark:text-white">
                    Ask about Sandesh
                  </p>
                  <p className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                    Skills, projects &amp; contact info
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  title="New chat"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close chat assistant"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap ${
                        isUser
                          ? 'rounded-br-sm bg-[#2563EB] text-white'
                          : 'rounded-bl-sm border border-zinc-200/80 bg-zinc-50 text-zinc-800 dark:border-white/[0.08] dark:bg-[#111827] dark:text-zinc-100'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {showStarters && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {STARTER_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendQuestion(q)}
                      className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-left text-xs font-medium text-zinc-700 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/10 dark:bg-[#0F1521] dark:text-zinc-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-zinc-200/80 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-500 dark:border-white/[0.08] dark:bg-[#111827] dark:text-zinc-400">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#2563EB] dark:text-blue-400" />
                    <span>Thinking...</span>
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/30 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:bg-red-500/10 dark:text-red-200"
                >
                  <p>{error}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] font-medium">
                    <a
                      href={CONTACT_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline"
                    >
                      <MessageCircle className="h-3 w-3" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="inline-flex items-center gap-1 underline"
                    >
                      <Mail className="h-3 w-3" />
                      <span>Email Sandesh</span>
                    </a>
                  </div>
                </div>
              )}

              <div ref={listEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-zinc-200 bg-white p-3 dark:border-white/[0.08] dark:bg-[#0B0F17]"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={600}
                  placeholder="Ask a question about Sandesh..."
                  aria-label="Ask a question about Sandesh"
                  className="flex-1 rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 focus:border-[#2563EB] focus:outline-none dark:border-white/10 dark:bg-[#070A10] dark:text-white dark:placeholder-zinc-500 dark:focus:border-blue-400"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send message"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Bottom-Right Floating Dock: Ask AI + WhatsApp */}
      <div className="fixed right-5 bottom-5 z-40 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-label={open ? 'Close AI chat assistant' : 'Ask AI about Sandesh'}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-900 shadow-lg shadow-zinc-900/10 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/15 dark:bg-[#0F1521] dark:text-white dark:shadow-black/40 dark:hover:border-blue-400 dark:hover:text-blue-400 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          {open ? (
            <X className="h-4 w-4 shrink-0" />
          ) : (
            <MessageSquareText className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-blue-400" />
          )}
          <span>{open ? 'Close' : 'Ask AI'}</span>
        </button>

        <a
          href={CONTACT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp at ${CONTACT_INFO.whatsappDisplay}`}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-emerald-600 px-4 text-xs font-semibold text-white shadow-lg shadow-emerald-950/30 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-emerald-500 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
