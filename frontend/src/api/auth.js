import { apiClient, refreshAccessToken, sessionClient } from "./client";

export const authApi = {
  async login(credentials) {
    const { data } = await sessionClient.post("/login", credentials);
    return data.data;
  },
  async register(registration) {
    const { data } = await sessionClient.post("/register", registration);
    return data.data;
  },
  async me() {
    const { data } = await apiClient.get("/me");
    return data.data.user;
  },
  async logout() {
    await sessionClient.post("/logout");
  },
  refresh: refreshAccessToken,
};
