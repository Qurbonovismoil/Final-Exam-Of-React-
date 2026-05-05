import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type UserRole = "Candidate" | "Organization" | "Admin";

export interface UserData {
  id: number;
  fullName: string;
  email: string;
  role: UserRole;
}

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  user: UserData | null;
}

const STORAGE_KEY = "auth-storage";

function loadFromStorage(): AuthState {
  try {
    const token = localStorage.getItem("token");
    const refreshToken = localStorage.getItem("refreshToken");
    const rawUser = localStorage.getItem("user");
    
    return { 
      token: token || null, 
      refreshToken: refreshToken || null, 
      user: rawUser ? JSON.parse(rawUser) : null 
    };
  } catch {}
  return { token: null, refreshToken: null, user: null };
}

const initialState: AuthState = loadFromStorage();

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken(state, action: PayloadAction<string>) {
      state.token = action.payload;
      localStorage.setItem("token", action.payload);
    },
    setRefreshToken(state, action: PayloadAction<string>) {
      state.refreshToken = action.payload;
      localStorage.setItem("refreshToken", action.payload);
    },
    setUser(state, action: PayloadAction<UserData>) {
      state.user = action.payload;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
    logout(state) {
      state.token = null;
      state.refreshToken = null;
      state.user = null;
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
    },
  },
});

export const { setToken, setRefreshToken, setUser, logout } = authSlice.actions;
export default authSlice.reducer;
