import { useEffect, useRef, useState } from 'react';
import {
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { AI_BOT_AVATAR, CONTACT_INFO } from '../data/portfolioData';
import { getPortfolioAssistantReply } from '../utils/portfolioAssistant';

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
  text: "Hi! I'm Sandesh's AI assistant. Ask me anything about his skills, live projects, services, or how to get in touch.",
};

const LINK_PATTERN =
  /(https?:\/\/[^\s)>,]+|sandeshjoshi236@gmail\.com|\+977\s?9812794446)/g;

function renderMessageText(text: string, isUser: boolean) {
  const parts = text.split(LINK_PATTERN);
  return parts.map((part, idx) => {
    if (/^https?:\/\//.test(part)) {
      const cleaned = part.replace(/[.,;!?]+$/, '');
      const trailing = part.slice(cleaned.length);
      let label = cleaned;
      try {
        const u = new URL(cleaned);
        label = u.hostname.replace(/^www\./, '') + (u.pathname !== '/' ? u.pathname : '');
        if (label.length > 36) label = `${label.slice(0, 33)}…`;
      } catch {
        label = cleaned;
      }
      return (
        <span key={idx}>
          <a
            href={cleaned}
            target="_blank"
            rel="noopener noreferrer"
            className={`underline underline-offset-2 font-medium break-all ${
              isUser
                ? 'text-white hover:text-blue-100'
                : 'text-[#2563EB] hover:text-[#1D4ED8] dark:text-blue-400 dark:hover:text-blue-300'
            }`}
          >
            {label}
          </a>
          {trailing}
        </span>
      );
    }
    if (part === 'sandeshjoshi236@gmail.com') {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className={`underline underline-offset-2 font-medium break-all ${
            isUser
              ? 'text-white hover:text-blue-100'
              : 'text-[#2563EB] hover:text-[#1D4ED8] dark:text-blue-400 dark:hover:text-blue-300'
          }`}
        >
          {part}
        </a>
      );
    }
    if (/^\+977\s?9812794446$/.test(part)) {
      return (
        <a
          key={idx}
          href={CONTACT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`underline underline-offset-2 font-medium whitespace-nowrap ${
            isUser
              ? 'text-white hover:text-blue-100'
              : 'text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300'
          }`}
        >
          {part}
        </a>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

interface FloatingAiChatProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
}

export function FloatingAiChat({ open, onToggle, onClose }: FloatingAiChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 120);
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

  const sendQuestion = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const historyPayload = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const reply = getPortfolioAssistantReply(trimmed, historyPayload);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: reply,
        },
      ]);
      setLoading(false);
      timerRef.current = null;
    }, 120);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const handleReset = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setLoading(false);
    setMessages([WELCOME_MESSAGE]);
    setInput('');
    inputRef.current?.focus();
  };

  const showStarters = messages.length === 1 && !loading;

  return (
    <>
      {/* Chat Dialog Panel: positioned neatly beside the dock on desktop, cleanly above on mobile */}
      {open && (
        <section
          role="dialog"
          aria-label="Sandesh's AI Assistant"
          className="animate-chat-in fixed right-4 left-4 bottom-28 z-50 flex h-[min(540px,calc(100vh-8.5rem))] flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-900/15 sm:left-auto sm:right-[5.75rem] sm:bottom-5 sm:h-[min(540px,calc(100vh-4rem))] sm:w-[388px] dark:border-white/12 dark:bg-[#0B0F17] dark:shadow-black/65"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-zinc-200 bg-zinc-50/95 px-4 py-3.5 dark:border-white/[0.08] dark:bg-[#0F1521]">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative h-10 w-10 shrink-0">
                <img
                  src={AI_BOT_AVATAR}
                  alt="AI Chatbot Assistant"
                  width={40}
                  height={40}
                  loading="lazy"
                  decoding="async"
                  className="h-10 w-10 rounded-full border border-blue-500/30 object-cover shadow-sm"
                />
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500 dark:border-[#0F1521]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-zinc-950 dark:text-white">
                    Sandesh&apos;s AI Assistant
                  </p>
                  <p className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                    Ask about skills, projects &amp; contact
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
            <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isUser && (
                      <img
                        src={AI_BOT_AVATAR}
                        alt=""
                        aria-hidden="true"
                        width={24}
                        height={24}
                        loading="lazy"
                        decoding="async"
                        className="h-6 w-6 shrink-0 rounded-full border border-zinc-200 object-cover dark:border-white/15"
                      />
                    )}
                    <div
                      className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap ${
                        isUser
                          ? 'rounded-br-sm bg-[#2563EB] text-white'
                          : 'rounded-bl-sm border border-zinc-200/80 bg-zinc-50 text-zinc-800 dark:border-white/[0.08] dark:bg-[#111827] dark:text-zinc-100'
                      }`}
                    >
                      {renderMessageText(msg.text, isUser)}
                    </div>
                  </div>
                );
              })}

              {showStarters && (
                <div className="flex flex-wrap gap-1.5 pl-8 pt-1">
                  {STARTER_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendQuestion(q)}
                      className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-left text-xs font-medium text-zinc-700 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/10 dark:bg-[#0F1521] dark:text-zinc-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="flex items-end gap-2 justify-start">
                  <img
                    src={AI_BOT_AVATAR}
                    alt=""
                    aria-hidden="true"
                    width={24}
                    height={24}
                    loading="lazy"
                    decoding="async"
                    className="h-6 w-6 shrink-0 rounded-full border border-zinc-200 object-cover dark:border-white/15"
                  />
                  <div className="inline-flex items-center gap-1 rounded-2xl rounded-bl-sm border border-zinc-200/80 bg-zinc-50 px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#111827]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2563EB] dark:bg-blue-400" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2563EB] [animation-delay:120ms] dark:bg-blue-400" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2563EB] [animation-delay:240ms] dark:bg-blue-400" />
                  </div>
                </div>
              )}

              <div ref={listEndRef} />
            </div>

            {/* Quick Follow-Up Questions */}
            {!showStarters && !loading && (
              <div className="flex gap-1.5 overflow-x-auto border-t border-zinc-100 bg-zinc-50/70 px-3 py-2 dark:border-white/[0.06] dark:bg-[#0D131F]/80">
                {STARTER_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendQuestion(q)}
                    className="shrink-0 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/10 dark:bg-[#111827] dark:text-zinc-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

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
        </section>
      )}

      {/* Clean Vertical Bottom-Right Floating Dock: AI Avatar Trigger + WhatsApp */}
      <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-label={open ? 'Close AI chat assistant' : 'Open AI chat assistant'}
          title="Ask AI about Sandesh"
          className="group relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border-2 border-[#2563EB]/70 bg-[#0B0F17] shadow-xl shadow-blue-950/35 transition-transform duration-150 hover:scale-105 hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          {open ? (
            <X className="h-5 w-5 text-white" />
          ) : (
            <img
              src={AI_BOT_AVATAR}
              alt="Ask AI"
              width={56}
              height={56}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
          )}
        </button>

        <a
          href={CONTACT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp at ${CONTACT_INFO.whatsappDisplay}`}
          title="Chat on WhatsApp"
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 text-xs font-semibold text-white shadow-lg shadow-emerald-950/30 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-emerald-500 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </>
  );
}
