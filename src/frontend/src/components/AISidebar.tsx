import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Send, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { type AppId, useWorkspace } from "../context/WorkspaceContext";
import { APP_COLORS, MUTED_COLOR } from "../utils/appColors";

const APP_CONTEXT: Record<AppId, { welcome: string; actions: string[] }> = {
  home: {
    welcome:
      "I can help you navigate your workspace, find files, or get a summary of recent activity.",
    actions: [
      "Summarize recent activity",
      "Find my recent documents",
      "What's due this week?",
    ],
  },
  documents: {
    welcome:
      "I can help you draft, improve, or summarize documents. What are you working on?",
    actions: [
      "Summarize this document",
      "Suggest improvements",
      "Draft an outline",
    ],
  },
  sheets: {
    welcome:
      "I can help you write formulas, analyze data, or explain your spreadsheet.",
    actions: [
      "Write a SUM formula",
      "Explain this data",
      "Find the max in column A",
    ],
  },
  presentations: {
    welcome:
      "I can help you structure slides, write talking points, or suggest improvements.",
    actions: [
      "Suggest slide structure",
      "Write talking points",
      "Make this more concise",
    ],
  },
  tasks: {
    welcome:
      "I can help you plan, prioritize, or break down tasks. What's on your board?",
    actions: ["Suggest subtasks", "Prioritize my tasks", "Estimate effort"],
  },
  calendar: {
    welcome:
      "I can help you plan events, find scheduling conflicts, or draft meeting agendas.",
    actions: [
      "Draft meeting agenda",
      "Find free slots this week",
      "Summarize upcoming events",
    ],
  },
  chat: {
    welcome:
      "I can summarize conversations, suggest replies, or find key decisions in threads.",
    actions: ["Summarize this channel", "Find key decisions", "Draft a reply"],
  },
  notes: {
    welcome:
      "I can help you organize notes, suggest tags, or link related ideas.",
    actions: ["Suggest tags", "Find related notes", "Summarize this note"],
  },
  projects: {
    welcome:
      "I can help you plan projects, track progress, or identify blockers.",
    actions: [
      "Summarize project status",
      "Identify blockers",
      "Suggest next steps",
    ],
  },
  activity: {
    welcome:
      "I can analyze your team's activity patterns or highlight important events.",
    actions: [
      "Summarize today's activity",
      "Who was most active?",
      "What changed this week?",
    ],
  },
  people: {
    welcome: "I can help you draft invite messages or understand team roles.",
    actions: ["Draft an invite message", "Explain roles", "Who should I add?"],
  },
};

const STUB_RESPONSES = [
  "I've analyzed your request. Here's what I suggest: Focus on the highest-priority items first, then work through the rest systematically. Let me know if you'd like me to elaborate on any specific aspect.",
  "Great question! Based on what you've described, the most effective approach would be to break this down into smaller, manageable steps. Start with a clear goal, then map out the key milestones.",
  "I can see a few ways to approach this. The most efficient option is to consolidate related items, then prioritize by impact and urgency. Would you like me to create a structured plan?",
  "Here's my analysis: The current setup looks good overall. I'd recommend reviewing the structure and ensuring consistency throughout. Would you like specific suggestions for any section?",
];

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
}

// Isolated color tokens — all sourced from appColors
const AI_ACCENT_BG = `${APP_COLORS.chat}26`; // ~15% opacity
const AI_ACCENT_COLOR = APP_COLORS.chat;
const PRIMARY_COLOR = APP_COLORS.home;
const BUBBLE_BG = "oklch(0.97 0.005 247)";
const BUBBLE_FOREGROUND = "oklch(0.25 0.015 264)";

export default function AISidebar() {
  const { activeApp, setAiPanelOpen } = useWorkspace();
  const ctx = APP_CONTEXT[activeApp];
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, 50);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [scrollToBottom]);

  const sendMessage = useCallback(
    (content: string) => {
      if (!content.trim() || isTyping) return;
      const userMsg: Message = {
        id: `u-${Date.now()}`,
        role: "user",
        content: content.trim(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsTyping(true);

      setTimeout(() => {
        const reply =
          STUB_RESPONSES[Math.floor(Math.random() * STUB_RESPONSES.length)];
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, role: "ai", content: reply },
        ]);
        setIsTyping(false);
      }, 1000);
    },
    [isTyping],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div
      className="h-full flex flex-col border-l border-border bg-card flex-shrink-0"
      style={{ width: "360px" }}
      data-ocid="ai.panel"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-border">
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-md flex items-center justify-center"
            style={{ background: AI_ACCENT_BG }}
          >
            <Sparkles size={13} style={{ color: AI_ACCENT_COLOR }} />
          </div>
          <span className="font-semibold text-sm text-foreground">
            AI Assistant
          </span>
        </div>
        <button
          type="button"
          onClick={() => setAiPanelOpen(false)}
          className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground transition-opacity duration-200 ease focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label="Close AI assistant"
          data-ocid="ai.close.button"
        >
          <X size={14} />
        </button>
      </div>

      {/* Thread */}
      <div className="flex-1 overflow-y-auto" ref={scrollRef}>
        <div className="p-4 space-y-3">
          {/* Welcome */}
          <div className="flex gap-2.5">
            <div
              className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
              style={{ background: AI_ACCENT_BG }}
            >
              <Sparkles size={11} style={{ color: AI_ACCENT_COLOR }} />
            </div>
            <div
              className="flex-1 text-sm text-foreground rounded-xl rounded-tl-sm p-3 leading-relaxed"
              style={{ background: BUBBLE_BG }}
            >
              {ctx.welcome}
            </div>
          </div>

          {/* Quick actions */}
          {messages.length === 0 && (
            <div className="flex flex-col gap-1.5 ml-8">
              {ctx.actions.map((action) => (
                <button
                  type="button"
                  key={action}
                  onClick={() => sendMessage(action)}
                  className="text-left text-xs px-3 py-2 rounded-lg border border-border hover:bg-accent transition-opacity duration-200 ease focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ color: PRIMARY_COLOR }}
                  data-ocid="ai.quick_action.button"
                >
                  {action}
                </button>
              ))}
            </div>
          )}

          {/* Messages */}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex gap-2.5",
                msg.role === "user" ? "flex-row-reverse" : "",
              )}
            >
              {msg.role === "ai" && (
                <div
                  className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                  style={{ background: AI_ACCENT_BG }}
                >
                  <Sparkles size={11} style={{ color: AI_ACCENT_COLOR }} />
                </div>
              )}
              <div
                className="max-w-[85%] text-sm px-3 py-2.5 leading-relaxed"
                style={{
                  background: msg.role === "user" ? PRIMARY_COLOR : BUBBLE_BG,
                  color: msg.role === "user" ? "white" : BUBBLE_FOREGROUND,
                  borderRadius:
                    msg.role === "user"
                      ? "14px 14px 4px 14px"
                      : "4px 14px 14px 14px",
                }}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex gap-2.5">
              <div
                className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                style={{ background: AI_ACCENT_BG }}
              >
                <Sparkles size={11} style={{ color: AI_ACCENT_COLOR }} />
              </div>
              <div
                className="flex items-center gap-1 px-3 py-2.5 rounded-xl"
                style={{ background: BUBBLE_BG }}
              >
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      background: MUTED_COLOR,
                      animation: `ai-dot-pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="p-3 border-t border-border space-y-2">
        <div className="flex items-end gap-2 rounded-xl border border-border p-2">
          <Textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything…"
            className="flex-1 resize-none border-0 bg-transparent p-0 text-sm focus-visible:ring-0 focus-visible:ring-offset-0 min-h-[20px] max-h-[80px] text-foreground placeholder:text-muted-foreground"
            rows={1}
            data-ocid="ai.message.textarea"
          />
          <button
            type="button"
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isTyping}
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-opacity duration-200 ease flex-shrink-0 disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            style={{ background: PRIMARY_COLOR, color: "white" }}
            aria-label="Send message"
            data-ocid="ai.send.button"
          >
            <Send size={12} />
          </button>
        </div>
        <p className="text-center text-[11px] text-muted-foreground">
          AI responses may be inaccurate
        </p>
      </div>

      <style>{`
        @keyframes ai-dot-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
      `}</style>
    </div>
  );
}
