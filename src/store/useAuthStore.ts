import { create } from "zustand";
import type { AuthUser } from "../types/auth";
import { getMeRequest, loginRequest, logoutRequest } from "../api/authApi";

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loadUser: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem("auth_token"),
  isLoading: false,

  login: async (email, password) => {
    set({ isLoading: true });

    try {
      const data = await loginRequest(email, password);

      localStorage.setItem("auth_token", data.token);

      set({
        user: data.user,
        token: data.token,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  loadUser: async () => {
    const token = localStorage.getItem("auth_token");

    if (!token) return;

    set({ isLoading: true });

    try {
      const user = await getMeRequest();

      set({
        user,
        token,
        isLoading: false,
      });
    } catch {
      localStorage.removeItem("auth_token");

      set({
        user: null,
        token: null,
        isLoading: false,
      });
    }
  },

  logout: async () => {
    try {
      await logoutRequest();
    } finally {
      localStorage.removeItem("auth_token");

      set({
        user: null,
        token: null,
      });
    }
  },
}));