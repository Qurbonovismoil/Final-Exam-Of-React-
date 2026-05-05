import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { conversationService, Conversation, Message } from "../services/conversationService";
import { toast } from "sonner";

interface ConversationState {
  conversations: Conversation[];
  messages: Message[];
  activeConversationId: number | null;
  loading: boolean;
  messagesLoading: boolean;
  error: string | null;
}

const initialState: ConversationState = {
  conversations: [],
  messages: [],
  activeConversationId: null,
  loading: false,
  messagesLoading: false,
  error: null,
};

// Thunks
export const fetchConversations = createAsyncThunk(
  "conversation/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await conversationService.getConversations();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch conversations");
    }
  }
);

export const createConversation = createAsyncThunk(
  "conversation/create",
  async (participantIds: number[] | undefined, { dispatch, rejectWithValue }) => {
    try {
      const data = await conversationService.createConversation(participantIds);
      dispatch(fetchConversations());
      return data;
    } catch (error: any) {
      // Requirements: handle 500 error and show specific message
      if (error.response?.status === 500) {
        toast.error("Failed to create conversation");
      }
      return rejectWithValue("Failed to create conversation");
    }
  }
);

export const deleteConversation = createAsyncThunk(
  "conversation/delete",
  async (id: number, { dispatch, rejectWithValue }) => {
    try {
      await conversationService.deleteConversation(id);
      dispatch(fetchConversations());
      return id;
    } catch (error: any) {
      // Requirements: handle 403 error and show specific message
      if (error.response?.status === 403) {
        toast.error("You don't have permission to delete this conversation");
      } else {
        toast.error("Failed to delete conversation");
      }
      return rejectWithValue(error.response?.data?.message || "Delete failed");
    }
  }
);

export const fetchMessagesByConversation = createAsyncThunk(
  "message/fetchByConversation",
  async (conversationId: number, { rejectWithValue }) => {
    try {
      return await conversationService.getMessages(conversationId);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch messages");
    }
  }
);

export const sendMessage = createAsyncThunk(
  "message/send",
  async ({ conversationId, text }: { conversationId: number; text: string }, { dispatch, rejectWithValue }) => {
    try {
      const data = await conversationService.sendMessage(conversationId, text);
      dispatch(fetchMessagesByConversation(conversationId));
      return data;
    } catch (error: any) {
      toast.error("Failed to send message");
      return rejectWithValue(error.response?.data?.message || "Send failed");
    }
  }
);

export const deleteMessage = createAsyncThunk(
  "message/delete",
  async ({ id, conversationId }: { id: number; conversationId: number }, { dispatch, rejectWithValue }) => {
    try {
      await conversationService.deleteMessage(id);
      dispatch(fetchMessagesByConversation(conversationId));
      return id;
    } catch (error: any) {
      toast.error("Failed to delete message");
      return rejectWithValue(error.response?.data?.message || "Delete failed");
    }
  }
);

const conversationSlice = createSlice({
  name: "conversation",
  initialState,
  reducers: {
    setActiveConversation: (state, action: PayloadAction<number | null>) => {
      state.activeConversationId = action.payload;
      if (action.payload === null) {
        state.messages = [];
      }
    },
    clearMessages: (state) => {
      state.messages = [];
    }
  },
  extraReducers: (builder) => {
    // Fetch Conversations
    builder.addCase(fetchConversations.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchConversations.fulfilled, (state, action) => {
      state.loading = false;
      state.conversations = action.payload;
    });
    builder.addCase(fetchConversations.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Fetch Messages
    builder.addCase(fetchMessagesByConversation.pending, (state) => {
      state.messagesLoading = true;
    });
    builder.addCase(fetchMessagesByConversation.fulfilled, (state, action) => {
      state.messagesLoading = false;
      state.messages = action.payload;
    });
    builder.addCase(fetchMessagesByConversation.rejected, (state) => {
      state.messagesLoading = false;
    });
  },
});

export const { setActiveConversation, clearMessages } = conversationSlice.actions;
export default conversationSlice.reducer;
