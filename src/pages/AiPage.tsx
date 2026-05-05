import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Zap,
  Brain,
  Rocket,
  ChevronRight,
  Send,
  User,
  Loader2,
  Bot,
  AlertCircle,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/src/i18n";
import { SkillGapAdvisor } from "@/src/components/jobs/SkillGapAdvisor";
import { askAi } from "@/src/services/aiApi";

// ── Types ──────────────────────────────────────────────────────────────────────

interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "error";
  content: string;
  timestamp: Date;
}

// ── Suggested prompts ──────────────────────────────────────────────────────────

const SUGGESTED_PROMPTS = [
  "Analyze my resume and give tips",
  "What skills are in demand for a Frontend Developer?",
  "Help me write a cover letter for a React Developer role",
  "How do I negotiate a salary offer?",
];

// ── Component ──────────────────────────────────────────────────────────────────

export default function AiPage() {
  const t = useTranslations("Ai");

  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I am your career assistant. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ── Send message ─────────────────────────────────────────────────────────────

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const responseText = await askAi(trimmed);

      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: responseText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      const errorText =
        err?.response?.data?.message ||
        err?.response?.data?.description?.[0] ||
        err?.message ||
        "Something went wrong. Please try again.";

      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "error",
          content: errorText,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: "Hello! I am your career assistant. How can I help you today?",
        timestamp: new Date(),
      },
    ]);
  };

  // ── Render ───────────────────────────────────────────────────────────────────

  return (
    <div className="max-w-6xl mx-auto py-10 space-y-12">
      {/* Hero */}
      <div className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-widest"
        >
          <Sparkles size={14} /> AI-Powered Career Assistant
        </motion.div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
          Supercharge Your Career <br />
          <span className="text-primary italic">With Artificial Intelligence</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Our AI analyzes your skills, experience, and the job market to give you the ultimate competitive edge.
        </p>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <SkillGapAdvisor />

          <div className="aj-card p-6 space-y-4 bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
              <Brain className="text-primary" size={24} />
            </div>
            <h3 className="text-xl font-black">AI Interview Coach</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Practice interviews with our AI coach and get real-time feedback on your answers.
            </p>
            <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-xl border-none">
              Start Practice
            </Button>
          </div>
        </div>

        {/* Right content - MATCHING THE SCREENSHOT UI */}
        <div className="lg:col-span-2 space-y-6">
          <div className="aj-card overflow-hidden flex flex-col shadow-2xl" style={{ height: "600px" }}>
            {/* Purple Header */}
            <div className="bg-primary p-5 flex items-center justify-between text-white">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  <Bot size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl leading-none">AI Assistant</h3>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">ONLINE</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={clearChat}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <Trash2 size={20} />
                </button>
                <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 custom-scrollbar">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                  >
                    {/* Avatar */}
                    <div className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center shadow-md ${
                      msg.role === "user" ? "bg-primary text-white" : "bg-white text-primary border border-slate-200"
                    }`}>
                      {msg.role === "user" ? <User size={20} /> : <Bot size={20} />}
                    </div>

                    {/* Bubble */}
                    <div className={`max-w-[75%] px-5 py-4 rounded-3xl text-sm leading-relaxed shadow-sm ${
                      msg.role === "user"
                        ? "bg-primary text-white rounded-tr-none"
                        : msg.role === "error"
                        ? "bg-red-50 text-red-600 border border-red-100 rounded-tl-none"
                        : "bg-white text-slate-600 rounded-tl-none border border-slate-200/60"
                    }`}>
                      {msg.content}
                    </div>
                  </motion.div>
                ))}

                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-3 flex-row"
                  >
                    <div className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center bg-white text-primary border border-slate-200 shadow-md">
                      <Bot size={20} />
                    </div>
                    <div className="px-5 py-4 rounded-3xl rounded-tl-none bg-white border border-slate-200/60 flex items-center gap-2">
                      <Loader2 size={16} className="animate-spin text-primary" />
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest italic">Thinking...</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 bg-white border-t border-slate-100">
              <div className="relative flex items-center">
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isLoading}
                  placeholder="Ask anything about your career..."
                  className="w-full bg-slate-50 border-none rounded-2xl pl-6 pr-14 py-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-50 min-h-[56px] max-h-[150px] resize-none"
                  style={{ height: "56px" }}
                  onInput={(e) => {
                    const t = e.currentTarget;
                    t.style.height = "56px";
                    t.style.height = Math.min(t.scrollHeight, 150) + "px";
                  }}
                />
                <button
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20 disabled:opacity-30 disabled:scale-100"
                >
                  <Send size={18} />
                </button>
              </div>
              <div className="mt-4 flex items-center justify-center gap-1.5 opacity-40">
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary">PRESS ENTER TO SEND</span>
              </div>
            </div>
          </div>

          {/* Feature cards below */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {[
              {
                title: "Resume Optimizer",
                desc: "Get instant feedback on how to improve your resume for specific job descriptions.",
                icon: Rocket,
                color: "bg-blue-500",
              },
              {
                title: "Market Insights",
                desc: "Understand salary trends and high-demand skills in your region.",
                icon: Zap,
                color: "bg-amber-500",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="aj-card p-8 space-y-6 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className={`w-14 h-14 rounded-2xl ${feature.color}/10 flex items-center justify-center text-current`}>
                    <feature.icon className={feature.color.replace("bg-", "text-")} size={28} />
                  </div>
                  <h3 className="text-2xl font-black group-hover:text-primary transition-colors">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
                <Button variant="ghost" className="w-fit p-0 font-black text-primary hover:bg-transparent group-hover:gap-2 transition-all">
                  Learn More <ChevronRight size={18} />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.05); border-radius: 20px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,0.1); }
      `}</style>
    </div>
  );
}


