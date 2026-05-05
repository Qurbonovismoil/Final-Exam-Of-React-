import { useEffect, useState, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Plus, 
  Send, 
  Trash2, 
  MessageSquare, 
  Clock,
  ChevronLeft,
  Loader2,
  User,
  MoreVertical,
  ShieldAlert,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppSelector } from "@/src/store";
import { 
  useConversationsQuery,
  useMessagesQuery,
  useCreateConversationMutation,
  useDeleteConversationMutation,
  useSendMessageMutation,
  useDeleteMessageMutation,
  useUserDirectoryQuery,
  Conversation,
  Message
} from "@/src/hooks/useMessagesQueries";
import { cn } from "@/src/lib/utils";
import { toast } from "sonner";

export default function MessagesPage() {
  const currentUser = useAppSelector((s) => s.auth.user);
  const [activeConversationId, setActiveConversationId] = useState<number | null>(null);
  const [messageText, setMessageText] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Queries
  const { data: conversations = [], isLoading: isConvsLoading } = useConversationsQuery();
  const { data: messages = [], isLoading: isMessagesLoading } = useMessagesQuery(activeConversationId);
  const { data: userDirectory = [] } = useUserDirectoryQuery();

  // Mutations
  const createConvMutation = useCreateConversationMutation();
  const deleteConvMutation = useDeleteConversationMutation();
  const sendMsgMutation = useSendMessageMutation();
  const deleteMsgMutation = useDeleteMessageMutation();

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectConversation = (id: number) => {
    setActiveConversationId(id);
  };

  const handleCreateChat = async (userId: number) => {
    try {
      const newConv = await createConvMutation.mutateAsync(userId);
      setIsCreating(false);
      if (newConv?.id) {
        setActiveConversationId(newConv.id);
        toast.success("Chat started");
      }
    } catch (err) {
      toast.error("Failed to start chat");
    }
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!activeConversationId) {
      toast.error("Select conversation first");
      return;
    }
    if (!messageText.trim()) return;

    try {
      await sendMsgMutation.mutateAsync({ 
        conversationId: activeConversationId, 
        content: messageText 
      });
      setMessageText("");
    } catch (err) {
      toast.error("Failed to send message");
    }
  };

  const handleDeleteConversation = async (id: number) => {
    try {
      await deleteConvMutation.mutateAsync(id);
      if (activeConversationId === id) setActiveConversationId(null);
      toast.success("Chat deleted");
    } catch (err) {
      toast.error("Failed to delete chat");
    }
  };

  const handleDeleteMessage = async (msgId: number) => {
    if (!activeConversationId) return;
    try {
      await deleteMsgMutation.mutateAsync({ 
        messageId: msgId, 
        conversationId: activeConversationId 
      });
      toast.success("Message deleted");
    } catch (err) {
      toast.error("Failed to delete message");
    }
  };

  // Filtered data
  const filteredConversations = useMemo(() => {
    if (!searchQuery) return conversations;
    return conversations.filter(c => 
      c.lastMessagePreview?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      String(c.id).includes(searchQuery)
    );
  }, [conversations, searchQuery]);

  const activeConversation = conversations.find(c => c.id === activeConversationId);

  const getOtherUserId = (conv: Conversation) => {
    return conv.user1Id === currentUser?.id ? conv.user2Id : conv.user1Id;
  };

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-140px)] bg-card/40 backdrop-blur-xl rounded-[2.5rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col md:flex-row m-6 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 pointer-events-none" />
      
      {/* Sidebar: Conversations List */}
      <aside className={cn(
        "w-full md:w-96 border-r border-white/10 flex flex-col bg-card/30 backdrop-blur-md relative z-10",
        activeConversationId && "hidden md:flex"
      )}>
        <div className="p-8 border-b border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">Chats</h1>
            <Button 
              size="icon" 
              variant="outline" 
              className={cn(
                "rounded-2xl w-11 h-11 border-white/10 hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 shadow-lg",
                isCreating && "bg-primary text-primary-foreground"
              )}
              onClick={() => setIsCreating(!isCreating)}
            >
              {isCreating ? <X size={22} /> : <Plus size={22} />}
            </Button>
          </div>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={18} />
            <Input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..." 
              className="pl-12 h-12 rounded-2xl bg-white/5 border-white/10 focus-visible:ring-primary/30 focus-visible:bg-white/10 transition-all text-base"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar relative">
          {/* Create New Chat Selection Overlay */}
          <AnimatePresence>
            {isCreating && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute inset-x-4 top-4 z-20 bg-card border border-white/10 rounded-3xl shadow-2xl p-4 max-h-[80%] overflow-y-auto custom-scrollbar"
              >
                <div className="flex items-center justify-between mb-4 px-2">
                  <h3 className="font-black text-sm uppercase tracking-widest text-primary">New Message</h3>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">Select Professional</p>
                </div>
                <div className="space-y-2">
                  {userDirectory.filter(u => u.id !== currentUser?.id).map((user) => (
                    <div 
                      key={user.id}
                      onClick={() => handleCreateChat(user.id)}
                      className="p-3 rounded-2xl hover:bg-primary/10 cursor-pointer transition-all flex items-center gap-3 border border-transparent hover:border-primary/20"
                    >
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-black">
                        {user.fullName?.[0] || user.userName?.[0] || "?"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm truncate">{user.fullName || user.userName || "User"}</p>
                        <p className="text-[10px] text-muted-foreground truncate font-medium uppercase tracking-tighter">{user.role || "Professional"}</p>
                      </div>
                    </div>
                  ))}
                  {userDirectory.length <= 1 && (
                    <div className="text-center py-10">
                      <p className="text-xs font-bold text-muted-foreground italic">No other users found</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {isConvsLoading && (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 className="animate-spin text-primary w-10 h-10" />
              <p className="text-xs font-black text-muted-foreground uppercase tracking-[0.2em]">Syncing Chats</p>
            </div>
          )}

          {!isConvsLoading && filteredConversations.length === 0 && !isCreating && (
            <div className="text-center py-20 px-6 space-y-6">
              <div className="w-20 h-20 rounded-[2rem] bg-primary/5 flex items-center justify-center mx-auto text-primary/30 rotate-3">
                <MessageSquare size={40} />
              </div>
              <div className="space-y-2">
                <p className="text-lg font-bold text-foreground">No conversations yet</p>
                <p className="text-sm text-muted-foreground leading-relaxed">Start a conversation with your network.</p>
              </div>
            </div>
          )}

          <AnimatePresence mode="popLayout">
            {filteredConversations.map((conv, index) => {
              const otherUserId = getOtherUserId(conv);
              const isActive = activeConversationId === conv.id;
              
              return (
                <motion.div 
                  key={conv.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleSelectConversation(conv.id)}
                  className={cn(
                    "group p-4 rounded-[1.75rem] cursor-pointer transition-all duration-300 flex items-center gap-4 relative",
                    isActive 
                      ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/30 ring-1 ring-white/20" 
                      : "hover:bg-white/5 active:scale-[0.98]"
                  )}
                >
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black shrink-0 shadow-inner",
                    isActive ? "bg-white/20" : "bg-gradient-to-br from-primary/10 to-primary/5 text-primary"
                  )}>
                    {isActive ? <User size={28} /> : <span>{otherUserId}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold truncate text-base">User #{otherUserId}</h4>
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-tighter opacity-60",
                        isActive ? "text-white" : "text-muted-foreground"
                      )}>
                        {conv.lastMessageAt ? new Date(conv.lastMessageAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Just now"}
                      </span>
                    </div>
                    <p className={cn(
                      "text-sm truncate font-medium",
                      isActive ? "text-white/80" : "text-muted-foreground/70"
                    )}>
                      {conv.lastMessagePreview || "Click to start typing..."}
                    </p>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    className={cn(
                      "absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-xl h-10 w-10",
                      isActive ? "text-white hover:bg-white/10" : "text-destructive hover:bg-destructive/10"
                    )}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteConversation(conv.id);
                    }}
                  >
                    <Trash2 size={18} />
                  </Button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className={cn(
        "flex-1 flex flex-col bg-transparent relative z-10",
        !activeConversationId && "hidden md:flex items-center justify-center"
      )}>
        {!activeConversationId ? (
          <div className="text-center space-y-8 max-w-md px-10">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-32 h-32 bg-primary/5 rounded-[3rem] flex items-center justify-center mx-auto text-primary/40 relative shadow-2xl"
            >
              <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full" />
              <MessageSquare size={64} className="relative z-10" />
            </motion.div>
            <div className="space-y-4">
              <h3 className="text-4xl font-black tracking-tight">Select a Chat</h3>
              <p className="text-muted-foreground text-lg font-medium leading-relaxed">
                Connect with professionals and teams instantly across AI-JOB.
              </p>
            </div>
            <Button 
              size="lg"
              className="rounded-[1.5rem] font-black px-10 h-14 text-lg shadow-2xl shadow-primary/20 bg-primary hover:scale-105 transition-transform"
              onClick={() => setIsCreating(true)}
            >
              New Message
            </Button>
          </div>
        ) : (
          <>
            {/* Chat Header */}
            <div className="p-6 md:p-8 border-b border-white/10 flex items-center justify-between bg-white/5 backdrop-blur-xl sticky top-0 z-20">
              <div className="flex items-center gap-5">
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="md:hidden rounded-xl h-12 w-12"
                  onClick={() => setActiveConversationId(null)}
                >
                  <ChevronLeft size={24} />
                </Button>
                <div className="relative">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-primary font-black text-2xl shadow-lg ring-1 ring-white/10">
                    {getOtherUserId(activeConversation!)}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 border-4 border-card rounded-full shadow-lg shadow-emerald-500/20" />
                </div>
                <div>
                  <h3 className="font-black text-2xl tracking-tight leading-none">User #{getOtherUserId(activeConversation!)}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                    <span className="text-xs font-black text-emerald-500 uppercase tracking-widest">End-to-End Encrypted</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="icon" className="rounded-2xl w-12 h-12 border-white/10 hover:bg-white/5"><Clock size={20} /></Button>
                <Button variant="outline" size="icon" className="rounded-2xl w-12 h-12 border-white/10 hover:bg-white/5"><MoreVertical size={20} /></Button>
              </div>
            </div>

            {/* Messages List */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
              {isMessagesLoading && (
                <div className="flex flex-col items-center justify-center py-20 gap-3">
                  <Loader2 className="animate-spin text-primary w-8 h-8" />
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Syncing Messages</p>
                </div>
              )}

              {!isMessagesLoading && messages.length === 0 && (
                <div className="text-center py-32 opacity-40 space-y-4 max-w-xs mx-auto">
                  <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto">
                    <ShieldAlert size={32} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-black uppercase tracking-widest">No messages yet</p>
                    <p className="text-xs font-medium">Say hello to start the conversation!</p>
                  </div>
                </div>
              )}

              <AnimatePresence initial={false}>
                {messages.map((msg) => {
                  const isMine = msg.userId === currentUser?.id;
                  return (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      key={msg.id} 
                      className={cn(
                        "flex group mb-6",
                        isMine ? "justify-end" : "justify-start"
                      )}
                    >
                      <div className={cn(
                        "max-w-[85%] md:max-w-[70%] space-y-2",
                        isMine ? "items-end" : "items-start"
                      )}>
                        <div className={cn(
                          "p-5 rounded-[1.75rem] relative group/msg transition-all duration-300",
                          isMine 
                            ? "bg-primary text-primary-foreground rounded-tr-none shadow-2xl shadow-primary/20" 
                            : "bg-white/5 backdrop-blur-md text-foreground rounded-tl-none border border-white/5 shadow-xl"
                        )}>
                          <p className="text-base font-medium leading-relaxed tracking-tight break-words">{msg.content}</p>
                          <Button
                            size="icon"
                            variant="ghost"
                            className={cn(
                              "absolute top-1/2 -translate-y-1/2 opacity-0 group-hover/msg:opacity-100 transition-all duration-200 rounded-xl h-9 w-9 backdrop-blur-md",
                              isMine ? "-left-12 text-muted-foreground hover:text-destructive hover:bg-destructive/10" : "-right-12 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            )}
                            onClick={() => handleDeleteMessage(msg.id)}
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                        <div className={cn(
                          "flex items-center gap-2 px-2 opacity-50",
                          isMine ? "flex-row-reverse" : "flex-row"
                        )}>
                          <span className="text-[10px] font-black uppercase tracking-tighter">
                            {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="p-8 bg-white/5 backdrop-blur-2xl border-t border-white/10 relative z-20">
              <form 
                onSubmit={handleSendMessage}
                className="flex items-center gap-4 bg-white/5 p-3 rounded-[2rem] border border-white/10 focus-within:border-primary/40 focus-within:ring-4 focus-within:ring-primary/10 transition-all duration-500"
              >
                <div className="pl-3 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  <Plus size={24} />
                </div>
                <Input 
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Type your message..." 
                  className="bg-transparent border-none focus-visible:ring-0 shadow-none text-lg h-12 px-2 font-medium placeholder:text-muted-foreground/50"
                  disabled={sendMsgMutation.isPending}
                />
                <Button 
                  type="submit"
                  size="icon" 
                  disabled={!messageText.trim() || sendMsgMutation.isPending}
                  className="rounded-[1.25rem] h-12 w-12 shrink-0 shadow-2xl shadow-primary/40 bg-primary hover:scale-110 active:scale-90 transition-all duration-300"
                >
                  {sendMsgMutation.isPending ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <Send size={22} className={cn("transition-transform duration-300", messageText.trim() && "translate-x-0.5 -translate-y-0.5 rotate-12")} />
                  )}
                </Button>
              </form>
            </div>
          </>
        )}
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.1);
        }
      `}</style>
    </div>
  );
}
