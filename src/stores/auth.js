import { defineStore } from "pinia";
import { authAPI } from "../services/api";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    token: localStorage.getItem("token") || null,
    user: JSON.parse(localStorage.getItem("user")) || null,
    isAuthenticated: !!localStorage.getItem("token"),
  }),

  actions: {
    async login(credentials) {
      try {
        const response = await authAPI.login(credentials);
        this.token = response.data.token;
        this.isAuthenticated = true;

        localStorage.setItem("token", this.token);

        return { success: true };
      } catch (error) {
        return {
          success: false,
          error: error.response?.data || "Login failed",
        };
      }
    },

    logout() {
      this.token = null;
      this.user = null;
      this.isAuthenticated = false;
      authAPI.logout();
    },
  },
});
