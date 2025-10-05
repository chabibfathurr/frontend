import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import qs from "qs";
import { formatPhoneNumber } from "./utils";

let accessToken: string | null = localStorage.getItem("accessToken");
let refreshToken: string | null = localStorage.getItem("refreshToken");
let isSigningIn: Promise<string | null | unknown> | null = null;
let isRefreshing = false;

let failedQueue: {
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}[] = [];

const api = axios.create({
  baseURL: "/api", // Use proxy instead of direct URL
  timeout: 5000,
});

// signin to request token access
async function signin(): Promise<string | null> {
  // Always attempt to sync with localStorage in case another module updated tokens
  accessToken = localStorage.getItem("accessToken");
  refreshToken = localStorage.getItem("refreshToken");

  // If we already have a valid token, return it
  if (accessToken) return accessToken;

  // If we're already in the process of signing in, wait for that to complete
  if (isSigningIn) {
    const result = await isSigningIn;
    return typeof result === "string" ? result : null;
  }

  // Start the signin process
  isSigningIn = (async () => {
    try {
      const res = await getPublicAccessToken();

      const tokens = res?.data?.tokens;

      if (!tokens?.accessToken) {
        throw new Error("No access token received from API");
      }

      accessToken = tokens.accessToken;
      refreshToken = tokens.refreshToken;

      localStorage.setItem("accessToken", accessToken!);
      localStorage.setItem("refreshToken", refreshToken!);

      isSigningIn = null;
      return accessToken;
    } catch (error) {
      console.error("❌ Error getting initial token:", error);
      isSigningIn = null;
      throw error;
    }
  })();

  const result = await isSigningIn;
  return typeof result === "string" ? result : null;
}

// refresh token
async function refresh(): Promise<string | null> {
  if (!refreshToken) {
    // If no refresh token, get a new public access token
    return await getNewPublicToken();
  }

  try {
    const payload = qs.stringify({});
    const res = await axios.post(`/api/auth/refresh-token`, payload, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${refreshToken}`,
      },
    });

    // Handle new response format with tokens structure
    if (res.data?.data?.tokens) {
      accessToken = res.data.data.tokens.accessToken;
      refreshToken = res.data.data.tokens.refreshToken;
    } else if (res.data?.token) {
      // Fallback to old format
      accessToken = res.data.token;
      refreshToken = res.data.refresh_token;
    } else {
      throw new Error("Invalid refresh token response format");
    }

    localStorage.setItem("accessToken", accessToken!);
    localStorage.setItem("refreshToken", refreshToken!);

    return accessToken;
  } catch (error) {
    console.error("❌ Token refresh failed:", error);
    // If refresh fails, try to get a new public access token
    return await getNewPublicToken();
  }
}

// Helper function to get new public access token
async function getNewPublicToken(): Promise<string | null> {
  try {
    const res = await getPublicAccessToken();

    const tokens = res?.data?.tokens;

    if (!tokens?.accessToken) {
      throw new Error("No access token received from API");
    }

    accessToken = tokens.accessToken;
    refreshToken = tokens.refreshToken;

    localStorage.setItem("accessToken", accessToken!);
    localStorage.setItem("refreshToken", refreshToken!);

    return accessToken;
  } catch (error) {
    throw error;
  }
}

// queue biar gak spam refresh
function processQueue(error: unknown, token: string | null = null) {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else if (token) {
      prom.resolve(token);
    }
  });
  failedQueue = [];
}

// request interceptor to ensure initial token is attached
api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  try {
    const token = await signin();

    if (token && typeof token === "string") {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      console.warn("⚠️ No valid token available for request");
    }
  } catch (error) {
    console.error("❌ Failed to get token for request:", error);
    // Don't block the request, let it proceed and handle the error in response interceptor
  }

  return config;
});

// response interceptor
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    if (
      (error.response?.status === 401 || error.response?.status === 404) &&
      !originalRequest._retry
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token) => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              resolve(api(originalRequest));
            },
            reject,
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const newToken = await refresh();
        processQueue(null, newToken);

        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (err) {
        processQueue(err, null);
        accessToken = null;
        refreshToken = null;

        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

// Initialize API - ensure we have a token on first load
export const initializeApi = async (): Promise<void> => {
  try {
    // Ensure module-level tokens are synced from localStorage and obtain a token if needed
    accessToken = localStorage.getItem("accessToken");
    refreshToken = localStorage.getItem("refreshToken");
    await signin();
  } catch (error) {
    throw error;
  }
};

// Allow other modules to sync tokens into this module (to avoid duplicate public-token calls)
export const setAccessTokens = (a: string | null, r: string | null) => {
  accessToken = a;
  refreshToken = r;
};

// Test API connection
export const testApiConnection = async (): Promise<boolean> => {
  try {
    const response = await api.get("/health"); // Assuming there's a health endpoint

    return true;
  } catch (error) {
    return false;
  }
};

/**
 * --- Merged functions originally from proxy.ts ---
 * These functions perform auth-related requests but use axios directly
 * to avoid circular interceptor behavior when necessary.
 */

// Get public access token
export const getPublicAccessToken = async () => {
  try {
    const payload = {};
    const response = await axios.post("/api/auth/public-access", payload, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });

    // If tokens present, update local storage/module tokens
    if (
      response.data?.data?.tokens?.accessToken &&
      response.data?.data?.tokens?.refreshToken
    ) {
      updateTokens(
        response.data.data.tokens.accessToken,
        response.data.data.tokens.refreshToken
      );
    }

    return response.data;
  } catch (error) {
    throw error;
  }
};

// Check user auth with provided token (direct call)
export const checkUserAuth = async (token: string) => {
  try {
    const response = await axios.post(
      "/api/auth/user-auth",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        timeout: 5000,
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Verify OTP
export const verifyOTP = async (phone: string, otp: string, token: string) => {
  try {
    const response = await axios.post(
      "/api/auth/verify-otp",
      { phone: formatPhoneNumber(phone), otp_code: Number(otp) },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        timeout: 5000,
      }
    );

    if (
      response.data?.data?.tokens?.accessToken &&
      response.data?.data?.tokens?.refreshToken
    ) {
      updateTokens(
        response.data.data.tokens.accessToken,
        response.data.data.tokens.refreshToken
      );
    }

    return response.data;
  } catch (error) {
    throw error;
  }
};

// Verify password/login
export const verifyPassword = async (
  phone: string,
  otp: string,
  token: string
) => {
  try {
    const response = await axios.post(
      "/api/auth/crtl-login",
      { username: phone, password: otp },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        timeout: 5000,
      }
    );

    if (
      response.data?.data?.tokens?.accessToken &&
      response.data?.data?.tokens?.refreshToken
    ) {
      updateTokens(
        response.data.data.tokens.accessToken,
        response.data.data.tokens.refreshToken
      );
    }

    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update tokens centrally (keeps module variables + localStorage in sync)
export const updateTokens = (
  newAccessToken: string,
  newRefreshToken: string
) => {
  if (!newAccessToken || !newRefreshToken) {
    throw new Error("Invalid tokens provided to updateTokens");
  }
  accessToken = newAccessToken;
  refreshToken = newRefreshToken;
  try {
    localStorage.setItem("accessToken", newAccessToken);
    localStorage.setItem("refreshToken", newRefreshToken);
  } catch (err) {
    console.error("Failed to save tokens to localStorage", err);
  }
};

export const verifyTokenUpdate = () => {
  const storedAccessToken = localStorage.getItem("accessToken");
  const storedRefreshToken = localStorage.getItem("refreshToken");
  return (
    accessToken === storedAccessToken && refreshToken === storedRefreshToken
  );
};

export default api;
