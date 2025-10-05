import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import qs from "qs";
import { formatPhoneNumber } from "./utils";

let accessToken: string | null = localStorage.getItem("accessToken");
let refreshToken: string | null = localStorage.getItem("refreshToken");
let tokenExpiresAt: number | null = null;
let isSigningIn: Promise<string | null | unknown> | null = null;
let isRefreshing = false;

// Initialize token expiration time
const initTokenExpiration = () => {
  const expiresIn = localStorage.getItem("tokenExpiresIn");
  if (expiresIn) {
    tokenExpiresAt = parseInt(expiresIn);
  }
};

// Check if token is actually expired
const isTokenExpired = (): boolean => {
  if (!tokenExpiresAt) {
    return false;
  }
  
  const now = Date.now();
  return now >= tokenExpiresAt;
};

// Initialize token expiration on module load
initTokenExpiration();

// Remove aggressive background refresh - only refresh on 401 responses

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
  initTokenExpiration(); // Re-initialize expiration time

  // If we already have a valid token and it's not expired, return it
  if (accessToken && !isTokenExpired()) {
    return accessToken;
  }

  // Check if user is authenticated - if yes, try refresh token first
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  
  if (isAuthenticated && refreshToken) {
    try {
      const newToken = await refresh();
      if (newToken) {
        return newToken;
      }
    } catch (error) {
      // If refresh fails, continue to get public access token
    }
  }

  // If we're already in the process of signing in, wait for that to complete
  if (isSigningIn) {
    const result = await isSigningIn;
    return typeof result === "string" ? result : null;
  }

  // Start the signin process (get public access token)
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
    // If no refresh token, check if user is authenticated
    const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
    if (isAuthenticated) {
      // If authenticated but no refresh token, this is an error state
      throw new Error("No refresh token available for authenticated user");
    }
    // If not authenticated, get a new public access token
    return await getNewPublicToken();
  }

  try {
    const payload = {};
    
    const res = await axios.post(`/api/auth/refresh-token`, payload, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Refresh ${refreshToken}`,
      },
      timeout: 10000, // 10 second timeout
    });

    return handleRefreshResponse(res);
  } catch (error: any) {
    // If it's a JSON parsing error, try alternative payload formats
    if (error.response?.data?.msg?.includes('not valid JSON')) {
      return await tryAlternativeRefreshPayload(refreshToken);
    }

    // If refresh fails, check authentication state
    const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
    if (isAuthenticated) {
      // If authenticated but refresh fails, throw error (don't fall back to public access)
      throw error;
    }
    
    // If not authenticated, try to get a new public access token
    return await getNewPublicToken();
  }
}

// Try alternative payload formats for refresh token
async function tryAlternativeRefreshPayload(refreshToken: string): Promise<string | null> {
  // Try with no payload at all
  try {
    const res = await axios.post(`/api/auth/refresh-token`, undefined, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Refresh ${refreshToken}`,
      },
      timeout: 10000,
    });
    
    return handleRefreshResponse(res);
  } catch (error: any) {
    // Continue to next attempt
  }
  
  // Try with empty string
  try {
    const res = await axios.post(`/api/auth/refresh-token`, "", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Refresh ${refreshToken}`,
      },
      timeout: 10000,
    });
    
    return handleRefreshResponse(res);
  } catch (error: any) {
    // Continue to next attempt
  }
  
  // Try with URL-encoded format
  try {
    const payload = qs.stringify({});
    const res = await axios.post(`/api/auth/refresh-token`, payload, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Refresh ${refreshToken}`,
      },
      timeout: 10000,
    });
    
    return handleRefreshResponse(res);
  } catch (error: any) {
    // All attempts failed
  }
  
  // Check authentication state before returning null
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  if (isAuthenticated) {
    // If authenticated but all refresh attempts failed, throw error
    throw new Error("All refresh token attempts failed for authenticated user");
  }
  
  return null;
}

// Helper function to handle refresh response
function handleRefreshResponse(res: any): string | null {
  // Handle new response format with tokens structure
  if (res.data?.data?.tokens) {
    accessToken = res.data.data.tokens.accessToken;
    refreshToken = res.data.data.tokens.refreshToken;
    tokenExpiresAt = res.data.data.tokens.expiresIn;
  } else if (res.data?.token) {
    // Fallback to old format
    accessToken = res.data.token;
    refreshToken = res.data.refresh_token;
    // For old format, assume 1 hour expiration if not provided
    tokenExpiresAt = Date.now() + (60 * 60 * 1000);
  } else {
    return null;
  }

  localStorage.setItem("accessToken", accessToken!);
  localStorage.setItem("refreshToken", refreshToken!);
  localStorage.setItem("tokenExpiresIn", tokenExpiresAt!.toString());

  return accessToken;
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
        localStorage.removeItem("tokenExpiresIn");
        localStorage.removeItem("isAuthenticated");
        localStorage.removeItem("userData");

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

    // Transform the response to match expected AuthCheckResponse format
    const responseData = response.data;
    
    // Check if the response indicates success (status "0000")
    const isSuccess = responseData.status === "0000";
    
    // Transform the response data to match UserCrtlData interface
    const userData = {
      uuid: responseData.data.uuid,
      role: "peserta", // Default role since it's not in the response
      profile: {
        uuid: responseData.data.uuid,
        name: "User", // Default name since it's not in the response
        bank_sampah: {
          uuid: responseData.data.uuid,
          name: "Default Bank Sampah"
        }
      },
      // Include the original response data for compatibility
      complete_onboarding: responseData.data.complete_onboarding
    };

    return {
      success: isSuccess,
      statusCode: responseData.status,
      message: responseData.msg,
      data: userData
    };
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
  newRefreshToken: string,
  expiresIn?: number
) => {
  if (!newAccessToken || !newRefreshToken) {
    throw new Error("Invalid tokens provided to updateTokens");
  }
  accessToken = newAccessToken;
  refreshToken = newRefreshToken;
  
  // Set expiration time if provided
  if (expiresIn) {
    tokenExpiresAt = expiresIn;
    localStorage.setItem("tokenExpiresIn", expiresIn.toString());
  }
  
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
