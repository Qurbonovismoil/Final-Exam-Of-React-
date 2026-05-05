import axios from "axios";

// Types
export interface AiAskRequest {
  prompt: string;
}

export interface AiAskResponse {
  answer?: string;
  result?: string;
  response?: string;
  text?: string;
  message?: string;
  data?: string | { answer?: string; result?: string; response?: string; text?: string; message?: string };
}

// Axios instance scoped to AI API
const aiAxios = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

aiAxios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * POST /api/Ai/ask
 * Send a prompt to the AI assistant and get a response.
 */
export const askAi = async (prompt: string): Promise<string> => {
  const { data } = await aiAxios.post<AiAskResponse>("/Ai/ask", { prompt });

  // Unwrap the backend response — try multiple possible field names
  const inner = (data as any)?.data ?? data;

  return (
    (typeof inner === "string" ? inner : null) ??
    inner?.answer ??
    inner?.result ??
    inner?.response ??
    inner?.text ??
    inner?.message ??
    "No response from AI."
  );
};
