import api from "./api";

export interface Conversation {
  id: number;
  participants?: any[];
  lastMessage?: string;
  updatedAt?: string;
}

export interface Message {
  id: number;
  conversationId: number;
  userId: number;
  content: string;
  createdAt: string;
}

const unwrap = (res: any) => res.data?.data || res.data || [];

export const conversationService = {
  getConversations: async () => {
    const res = await api.get("/api/Conversation");
    return unwrap(res);
  },

  createConversation: async (receiverId: number) => {
    // Fix: Using receiverId as requested to avoid 500 error
    const res = await api.post("/api/Conversation", { receiverId });
    return unwrap(res);
  },

  deleteConversation: async (id: number) => {
    const res = await api.delete(`/api/Conversation/${id}`);
    return unwrap(res);
  },

  getMessages: async (conversationId: number) => {
    const res = await api.get(`/api/Message/by-conversation/${conversationId}`);
    return unwrap(res);
  },

  sendMessage: async (conversationId: number, content: string) => {
    // Fix: Ensure body has conversationId and content
    const res = await api.post("/api/Message", { conversationId, content });
    return unwrap(res);
  },

  deleteMessage: async (id: number) => {
    const res = await api.delete(`/api/Message/${id}`);
    return unwrap(res);
  },
};
