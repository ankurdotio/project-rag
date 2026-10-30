import axios from "axios";

export class ApiError extends Error {
  constructor(message, status, fields = []) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fields = fields;
  }
}

export function toApiError(error) {
  if (error instanceof ApiError) return error;
  if (axios.isAxiosError(error)) {
    return new ApiError(
      error.response?.data?.message ||
        (error.code === "ECONNABORTED"
          ? "The request timed out. Please try again."
          : "We couldn't reach the server. Please try again."),
      error.response?.status,
      error.response?.data?.errors ?? [],
    );
  }
  return new ApiError("Something went wrong. Please try again.");
}

const options = {
  baseURL: "/api/v1/auth",
  withCredentials: true,
  timeout: 15000,
};

export const sessionClient = axios.create(options);
export const apiClient = axios.create(options);

let bridge;
let refreshRequest = null;

export function connectSession(session) {
  bridge = session;
}

// All expired requests share one cookie rotation, including initial restoration.
export function refreshAccessToken() {
  if (!refreshRequest) {
    refreshRequest = sessionClient
      .post("/refresh")
      .then(({ data }) => {
        bridge.setToken(data.data.accessToken);
        return data.data.accessToken;
      })
      .catch((error) => {
        const failure = toApiError(error);
        if (failure.status === 401) bridge.expire();
        throw failure;
      })
      .finally(() => {
        refreshRequest = null;
      });
  }
  return refreshRequest;
}

apiClient.interceptors.request.use((config) => {
  const token = bridge.getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (!axios.isAxiosError(error) || !error.config || error.response?.status !== 401) {
      throw toApiError(error);
    }
    const config = error.config;
    if (config.retried) {
      bridge.expire();
      throw toApiError(error);
    }
    config.retried = true;
    const failedToken = config.headers.Authorization;
    const currentToken = bridge.getToken();
    const token = currentToken && failedToken !== `Bearer ${currentToken}`
      ? currentToken
      : await refreshAccessToken();
    config.headers.Authorization = `Bearer ${token}`;
    return apiClient.request(config);
  },
);
