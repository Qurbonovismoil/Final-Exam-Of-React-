import { motion } from "framer-motion";
import { MessageSquare, Search, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useTranslations } from "@/src/i18n";

export default function Messages() {
  const t = useTranslations("Messages");

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-140px)] flex flex-col">
      <div className="flex-1 flex overflow-hidden aj-card bg-background/50 backdrop-blur-sm border-border/50">
        {/* Sidebar: Chat List */}
        <div className="w-full md:w-80 border-r border-border/50 flex flex-col">
          <div className="p-4 border-b border-border/50">
            <h1 className="text-xl font-black mb-4">{t("title") || "Messages"}</h1>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder={t("search_placeholder") || "Search messages..."} className="pl-9 bg-muted/30 border-none" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 cursor-pointer transition-colors group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shrink-0 group-hover:scale-105 transition-transform">
                  <User size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-bold text-sm truncate">User {i}</h4>
                    <span className="text-[10px] text-muted-foreground">12:3{i} PM</span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">Last message from user {i}...</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content: Chat Window */}
        <div className="hidden md:flex flex-1 flex-col items-center justify-center p-8 text-center bg-muted/5">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xs space-y-4"
          >
            <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center text-primary mx-auto shadow-2xl shadow-primary/20 border border-primary/20">
              <MessageSquare size={40} />
            </div>
            <h2 className="text-2xl font-black">{t("empty_state_title") || "Your Messages"}</h2>
            <p className="text-muted-foreground text-sm">
              {t("empty_state_desc") || "Select a chat to start messaging or search for someone in your network."}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
