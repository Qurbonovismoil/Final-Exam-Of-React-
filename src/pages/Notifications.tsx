import { motion } from "framer-motion";
import { Bell, UserPlus, Briefcase, Heart, MessageSquare } from "lucide-react";
import { useTranslations } from "@/src/i18n";

export default function Notifications() {
  const t = useTranslations("Notifications");

  const notifications = [
    { id: 1, type: "connection", text: "Faridun sent you a connection request", time: "2h ago", icon: UserPlus, color: "text-blue-500 bg-blue-500/10" },
    { id: 2, type: "job", text: "New Job: Frontend Developer at Tcell matches your profile", time: "5h ago", icon: Briefcase, color: "text-emerald-500 bg-emerald-500/10" },
    { id: 3, type: "like", text: "Someone liked your recent post", time: "Yesterday", icon: Heart, color: "text-pink-500 bg-pink-500/10" },
    { id: 4, type: "message", text: "You have a new message from Dilshod", time: "Yesterday", icon: MessageSquare, color: "text-purple-500 bg-purple-500/10" },
  ];

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black">{t("title") || "Notifications"}</h1>
        <button className="text-xs font-bold text-primary hover:underline">{t("mark_all_read") || "Mark all as read"}</button>
      </div>

      <div className="space-y-4">
        {notifications.map((notif, i) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="aj-card p-4 flex items-center gap-4 hover:border-primary/20 transition-all cursor-pointer group"
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border border-current/10 ${notif.color} group-hover:scale-110 transition-transform`}>
              <notif.icon size={20} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-foreground leading-snug">{notif.text}</p>
              <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">{notif.time}</span>
            </div>
            <div className="w-2 h-2 rounded-full bg-primary" />
          </motion.div>
        ))}

        {notifications.length === 0 && (
          <div className="aj-card p-20 text-center space-y-4">
            <Bell size={48} className="text-muted-foreground/20 mx-auto" />
            <p className="text-muted-foreground font-medium">{t("empty_state") || "No new notifications yet."}</p>
          </div>
        )}
      </div>
    </div>
  );
}
