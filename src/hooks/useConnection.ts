import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import api from "../lib/axios";
import { unwrapApiData } from "../lib/api-helpers";

export interface ConnectionModel {
  id: number;
  requesterId: number;
  addresseeId: number;
  status: "Pending" | "Accepted" | "Rejected";
  createdAt: string;
  otherUser?: {
    id: number;
    fullName: string;
    imageUrl?: string;
    headline?: string;
  };
}

const normalizeConnection = (c: any): ConnectionModel => ({
  id: c.id ?? c.Id,
  requesterId: c.requesterId ?? c.RequesterId ?? c.senderId ?? c.SenderId,
  addresseeId: c.addresseeId ?? c.AddresseeId ?? c.receiverId ?? c.ReceiverId,
  status: c.status ?? c.Status ?? "Pending",
  createdAt: c.createdAt ?? c.CreatedAt,
  otherUser: c.otherUser ?? c.OtherUser,
});

// ─── Queries ──────────────────────────────────────────────────────────────────

export const useConnectionsQuery = () => {
  return useQuery<ConnectionModel[]>({
    queryKey: ["connections", "my"],
    queryFn: async () => {
      const { data } = await api.get("/Connection/my");
      const result = unwrapApiData<any[]>(data);
      return Array.isArray(result) ? result.map(normalizeConnection) : [];
    },
  });
};

export const usePendingConnectionsQuery = () => {
  return useQuery<ConnectionModel[]>({
    queryKey: ["connections", "pending"],
    queryFn: async () => {
      const { data } = await api.get("/Connection/pending");
      const result = unwrapApiData<any[]>(data);
      return Array.isArray(result) ? result.map(normalizeConnection) : [];
    },
  });
};

/**
 * Returns the connection record between the current user and `otherUserId`,
 * or null if no connection exists. Useful for showing Connect/Pending/Connected states.
 */
export const useConnectionWithUserQuery = (otherUserId: number | undefined) => {
  return useQuery<ConnectionModel | null>({
    queryKey: ["connections", "with", otherUserId],
    queryFn: async () => {
      if (!otherUserId) return null;
      try {
        // Fetch all connections and find the one matching this user
        const { data } = await api.get("/Connection/all");
        const list = unwrapApiData<any[]>(data);
        if (!Array.isArray(list)) return null;
        const match = list.find(
          (c: any) =>
            (c.requesterId ?? c.RequesterId ?? c.senderId ?? c.SenderId) === otherUserId ||
            (c.addresseeId ?? c.AddresseeId ?? c.receiverId ?? c.ReceiverId) === otherUserId
        );
        return match ? normalizeConnection(match) : null;
      } catch {
        return null;
      }
    },
    enabled: !!otherUserId,
    staleTime: 10000,
  });
};

export const useConnectionRecommendationsQuery = () => {
  return useQuery<any[]>({
    queryKey: ["connections", "recommendations"],
    queryFn: async () => {
      try {
        const BASE_URL = "https://backendaijob.onrender.com";
        const token = localStorage.getItem("token");
        const { data } = await axios.get(`${BASE_URL}/api/User/directory`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        const result = unwrapApiData<any>(data);
        return Array.isArray(result) ? result : (result?.items || []);
      } catch {
        return [];
      }
    },
  });
};

// ─── Mutations ────────────────────────────────────────────────────────────────

/** POST /api/Connection/send/{addresseeId} */
export const useSendConnectionMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (addresseeId: number) => {
      const { data } = await api.post(`/Connection/send/${addresseeId}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["connections"] });
    },
  });
};

/** PUT /api/Connection/{connectionId}/respond   body: { accept: boolean } */
export const useRespondConnectionMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ connectionId, accept }: { connectionId: number; accept: boolean }) => {
      const { data } = await api.put(`/Connection/${connectionId}/respond`, { accept });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["connections"] });
    },
  });
};

/** DELETE /api/Connection/{connectionId} */
export const useRemoveConnectionMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (connectionId: number) => {
      const { data } = await api.delete(`/Connection/${connectionId}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["connections"] });
    },
  });
};
