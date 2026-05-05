import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import api from "../lib/axios";
import { useAppDispatch } from "../store";
import {
  setToken,
  setRefreshToken,
  setUser,
  UserRole,
} from "../store/authSlice";

// Utility to parse JWT token and extract user information
function parseJwt(token: string) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

export const useLoginMutation = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: async (payload: any) => {
      // payload: { email, password }
      const response = await api.post("/Auth/login", payload);
      return response; // Return full response object to use res.data.data.token
    },
    onSuccess: (res: any) => {
      // According to user request: res.data.data.token
      const token = res.data.data.token;
      const refreshToken = res.data.data.refreshToken;

      if (token) {
        // Redux setToken also saves to localStorage as "token" now
        dispatch(setToken(token));

        const decoded = parseJwt(token);
        if (decoded) {
          const role =
            decoded[
              "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
            ] ||
            decoded.role ||
            "Candidate";

          const id =
            decoded[
              "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
            ] ||
            decoded.nameid ||
            decoded.sub;

          const email =
            decoded[
              "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
            ] || decoded.email;

          const fullName = decoded.fullName || decoded.name || email;

          dispatch(
            setUser({
              id: Number(id),
              email,
              fullName,
              role: role as UserRole,
            })
          );
        }
      }

      if (refreshToken) {
        // Redux setRefreshToken also saves to localStorage as "refreshToken"
        dispatch(setRefreshToken(refreshToken));
      }

      // After login success navigate to /
      navigate("/");
    },
  });
};

export const useRegisterMutation = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (payload: any) => {
      // payload: { fullName, email, phoneNumber, password, role: "Candidate" }
      const response = await api.post("/Auth/register", payload);
      return response.data;
    },
    onSuccess: () => {
      // After register success navigate to /auth/login
      // (User said /login, but app route is /auth/login)
      navigate("/auth/login");
    },
  });
};
