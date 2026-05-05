import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getSkillGap, SkillGapResponse } from "../services/aiService";

interface AiState {
  skillGap: SkillGapResponse | null;
  loading: boolean;
  error: string | null;
}

const initialState: AiState = {
  skillGap: null,
  loading: false,
  error: null,
};

export const fetchSkillGap = createAsyncThunk(
  "ai/fetchSkillGap",
  async ({ userId, jobId }: { userId: number; jobId: number }, { rejectWithValue }) => {
    try {
      const data = await getSkillGap(userId, jobId);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch skill gap");
    }
  }
);

const aiSlice = createSlice({
  name: "ai",
  initialState,
  reducers: {
    clearAiState: (state) => {
      state.skillGap = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSkillGap.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSkillGap.fulfilled, (state, action) => {
        state.loading = false;
        state.skillGap = action.payload;
      })
      .addCase(fetchSkillGap.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearAiState } = aiSlice.actions;
export default aiSlice.reducer;
