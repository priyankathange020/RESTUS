import { MessageCircle, Minimize2, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useGetChatbotResponse } from "../hooks/useScanner";
import type { ChatMessage } from "../types";

// ---------------------------------------------------------------------------
// Quick-reply suggestion chips
// ---------------------------------------------------------------------------
const QUICK_REPLIES = [
  "What is phishing?",
  "How does scanning work?",
  "How do I use Restus?",
];

// ---------------------------------------------------------------------------
// Greeting message shown on first open
// ---------------------------------------------------------------------------
const GREETING: ChatMessage = {
  id: "greeting",
  role: "bot",
  content: "Hello! I'm your Restus AI assistant. How can I help you today? 🛡️",
  timestamp: Date.now(),
};

// ---------------------------------------------------------------------------
// Typing indicator
// ---------------------------------------------------------------------------
function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 max-w-[80%]">
      <div className="w-7 h-7 rounded-full gradient-bg flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-background">
        R
      </div>
      <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-card neon-border-purple flex gap-1 items-center">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-accent block"
            animate={{ y: [0, -5, 0] }}
            transition={{
              duration: 0.6,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.15,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Single message bubble
// ---------------------------------------------------------------------------
function MessageBubble({ msg }: { msg: ChatMessage }) {
  const isUser = msg.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, x: isUser ? 10 : -10 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className={`flex items-end gap-2 ${isUser ? "flex-row-reverse ml-auto max-w-[85%]" : "max-w-[85%]"}`}
    >
      {/* Avatar */}
      {!isUser && (
        <div className="w-7 h-7 rounded-full gradient-bg flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-background">
          R
        </div>
      )}

      {/* Bubble */}
      <div
        className={
          isUser
            ? "px-4 py-2.5 rounded-2xl rounded-br-sm text-sm leading-relaxed gradient-bg text-background font-medium shadow-lg glow-blue-sm"
            : "px-4 py-2.5 rounded-2xl rounded-bl-sm text-sm leading-relaxed bg-card neon-border-purple text-foreground"
        }
      >
        {msg.content}
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Main widget
// ---------------------------------------------------------------------------
export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [greeted, setGreeted] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const mutation = useGetChatbotResponse();

  // Auto-scroll on new messages or typing indicator change
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on message/typing state change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 320);
      if (!greeted) {
        setGreeted(true);
      }
    }
  }, [isOpen, greeted]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      // Add user message immediately
      const userMsg: ChatMessage = {
        id: `user_${Date.now()}`,
        role: "user",
        content: trimmed,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");

      // Show typing indicator after short delay
      const typingTimer = setTimeout(() => setIsTyping(true), 800);

      try {
        const botMsg = await mutation.mutateAsync(trimmed);
        clearTimeout(typingTimer);
        // Keep typing visible for at least 1.5s total
        setTimeout(
          () => {
            setIsTyping(false);
            setMessages((prev) => [...prev, botMsg]);
          },
          Math.max(0, 1500 - 800),
        );
      } catch {
        clearTimeout(typingTimer);
        setIsTyping(false);
        const errMsg: ChatMessage = {
          id: `err_${Date.now()}`,
          role: "bot",
          content: "Sorry, something went wrong. Please try again in a moment.",
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, errMsg]);
      }
    },
    [mutation],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleQuickReply = (text: string) => {
    sendMessage(text);
  };

  return (
    <div
      className="fixed z-50"
      style={{ bottom: "24px", right: "24px" }}
      data-ocid="chatbot-widget"
    >
      {/* Expanded chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chat-panel"
            initial={{ opacity: 0, scale: 0.85, y: 20, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ duration: 0.28, ease: [0.34, 1.56, 0.64, 1] }}
            className="mb-4 flex flex-col rounded-2xl overflow-hidden neon-border shadow-2xl"
            style={{
              width: "350px",
              height: "450px",
              background: "#0d0d16",
              boxShadow:
                "0 0 40px oklch(0.62 0.26 300 / 0.15), 0 25px 50px rgba(0,0,0,0.6)",
            }}
            data-ocid="chatbot-panel"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-card border-b border-border flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center glow-blue-sm">
                  <MessageCircle className="w-4 h-4 text-background" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground leading-none">
                    Restus Assistant
                  </p>
                  <p className="text-[11px] text-accent mt-0.5 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block animate-pulse" />
                    Online
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsOpen(false)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors-smooth"
                  aria-label="Minimize chatbot"
                  data-ocid="chatbot-minimize"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsOpen(false)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors-smooth"
                  aria-label="Close chatbot"
                  data-ocid="chatbot-close"
                >
                  <X className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-3 scrollbar-thin">
              {messages.map((msg) => (
                <MessageBubble key={msg.id} msg={msg} />
              ))}

              {/* Typing indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <TypingIndicator />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Auto-scroll anchor */}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies */}
            <AnimatePresence>
              {messages.length <= 2 && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="px-3 pb-2 flex flex-wrap gap-1.5 flex-shrink-0"
                >
                  {QUICK_REPLIES.map((reply) => (
                    <button
                      key={reply}
                      type="button"
                      onClick={() => handleQuickReply(reply)}
                      className="text-[11px] px-3 py-1.5 rounded-full border border-primary/30 text-primary hover:bg-primary/10 hover:border-primary/60 transition-smooth truncate max-w-full"
                      data-ocid="chatbot-quick-reply"
                    >
                      {reply}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input area */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-3 py-3 border-t border-border bg-card flex-shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything…"
                disabled={isTyping}
                className="flex-1 bg-background border border-input rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 disabled:opacity-50 transition-smooth min-w-0"
                data-ocid="chatbot-input"
              />
              <motion.button
                type="submit"
                disabled={!input.trim() || isTyping}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center flex-shrink-0 disabled:opacity-40 disabled:cursor-not-allowed glow-blue-sm transition-smooth"
                aria-label="Send message"
                data-ocid="chatbot-send"
              >
                <Send className="w-4 h-4 text-background" />
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating toggle button */}
      <div className="flex justify-end">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="open-btn"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onClick={() => setIsOpen(true)}
              className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center glow-blue relative"
              aria-label="Open Restus Assistant"
              data-ocid="chatbot-open"
            >
              {/* Pulsing ring */}
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-primary/60"
                animate={{ scale: [1, 1.4, 1.4], opacity: [0.8, 0, 0] }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeOut",
                }}
              />
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-accent/50"
                animate={{ scale: [1, 1.55, 1.55], opacity: [0.6, 0, 0] }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeOut",
                  delay: 0.5,
                }}
              />
              <MessageCircle className="w-6 h-6 text-background relative z-10" />
            </motion.button>
          ) : (
            <motion.button
              key="close-fab"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onClick={() => setIsOpen(false)}
              className="w-14 h-14 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth"
              aria-label="Close Restus Assistant"
              data-ocid="chatbot-fab-close"
            >
              <X className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
