import {
  AuthCheckResponse,
  AuthCrtlCheckResponse,
  VerifyOTPResponse,
} from "@/type/AuthContext";
import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import qs from "qs";
import { formatPhoneNumber } from "./utils";

const proxy = axios.create({
  baseURL: "/api",
  timeout: 5000,
});

// Token management variables
let accessToken: string | null = localStorage.getItem("accessToken");
let refreshToken: string | null = localStorage.getItem("refreshToken");
let isRefreshing = false;
let failedQueue: {
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}[] = [];

// Function to refresh token
async function refreshTokenRequest(): Promise<string | null> {
  if (!refreshToken) {
    throw new Error("No refresh token available");
  }

  try {
    console.log("=== DEBUG: refreshTokenRequest ===");
    console.log("Refresh token being used:", refreshToken);
    console.log("Endpoint:", "/auth/refresh-token");
    console.log("Request timestamp:", new Date().toISOString());

    // Try with form-encoded data first (common for refresh token endpoints)
    const payload = qs.stringify({});
    console.log("Request payload:", payload);

    const response = await proxy.post(`/auth/refresh-token`, payload, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Refresh ${refreshToken}`,
      },
      timeout: 5000,
    });

    console.log("=== DEBUG: refreshTokenRequest Response ===");
    console.log("Response status:", response.status);
    console.log("Response headers:", response.headers);
    console.log("Raw response data:", response.data);
    console.log("Response data type:", typeof response.data);
    console.log("Response data stringified:", JSON.stringify(response.data));

    // Check if response.data is a string that needs parsing
    let parsedData = response.data;
    if (typeof response.data === "string") {
      console.log("Response data is string, attempting to parse JSON");
      try {
        parsedData = JSON.parse(response.data);
        console.log("Parsed response data:", parsedData);
      } catch (parseError) {
        console.error("Failed to parse response data as JSON:", parseError);
        console.error("Raw response string:", response.data);
        throw new Error(`Invalid JSON response: ${response.data}`);
      }
    }

    // Validate response structure
    if (!parsedData || typeof parsedData !== "object") {
      console.error("Invalid response structure:", parsedData);
      throw new Error("Invalid response structure from refresh-token endpoint");
    }

    // Check for the actual response structure: data.tokens.accessToken and data.tokens.refreshToken
    if (
      !parsedData.data?.tokens?.accessToken ||
      !parsedData.data?.tokens?.refreshToken
    ) {
      console.error("Missing tokens in response:", parsedData);
      console.error(
        "Expected structure: data.tokens.accessToken and data.tokens.refreshToken"
      );
      console.error("Actual structure:", {
        hasData: !!parsedData.data,
        hasTokens: !!parsedData.data?.tokens,
        hasAccessToken: !!parsedData.data?.tokens?.accessToken,
        hasRefreshToken: !!parsedData.data?.tokens?.refreshToken,
      });
      throw new Error("Missing tokens in refresh-token response");
    }

    // Extract tokens from the correct structure
    const newAccessToken = parsedData.data.tokens.accessToken;
    const newRefreshToken = parsedData.data.tokens.refreshToken;
    const expiresIn = parsedData.data.tokens.expiresIn;

    console.log("Tokens extracted from response:");
    console.log("Access token length:", newAccessToken?.length || 0);
    console.log("Refresh token length:", newRefreshToken?.length || 0);
    console.log("Expires in:", expiresIn);

    // Update tokens using the centralized function
    console.log("Updating tokens after successful refresh");
    updateTokens(newAccessToken, newRefreshToken);

    // Verify that tokens were updated correctly
    const tokensUpdated = verifyTokenUpdate();
    if (!tokensUpdated) {
      console.error("Token update verification failed!");
      throw new Error("Token update verification failed");
    }

    console.log("Tokens extracted and updated successfully");
    console.log("New access token length:", newAccessToken?.length || 0);
    console.log("New refresh token length:", newRefreshToken?.length || 0);
    console.log("Tokens saved to localStorage via updateTokens function");
    console.log("=== END DEBUG: refreshTokenRequest ===");

    return newAccessToken;
  } catch (error) {
    console.error("=== ERROR: refreshTokenRequest ===");
    console.error("Error in refresh token request:", error);
    console.error("Error timestamp:", new Date().toISOString());

    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as any;
      console.error("Error response status:", axiosError.response?.status);
      console.error("Error response data:", axiosError.response?.data);
      console.error("Error response headers:", axiosError.response?.headers);
    }

    // If refresh fails, clear tokens
    accessToken = null;
    refreshToken = null;
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    console.error("Tokens cleared due to error");
    console.error("=== END ERROR: refreshTokenRequest ===");
    throw error;
  }
}

// Function to process failed queue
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

// Function to update tokens (for use by other parts of the app)
export const updateTokens = (
  newAccessToken: string,
  newRefreshToken: string
) => {
  console.log("=== updateTokens function called ===");
  console.log("Previous access token length:", accessToken?.length || 0);
  console.log("Previous refresh token length:", refreshToken?.length || 0);
  console.log("New access token length:", newAccessToken?.length || 0);
  console.log("New refresh token length:", newRefreshToken?.length || 0);

  // Validate tokens before updating
  if (!newAccessToken || !newRefreshToken) {
    console.error("Invalid tokens provided to updateTokens:", {
      newAccessToken: !!newAccessToken,
      newRefreshToken: !!newRefreshToken,
    });
    throw new Error("Invalid tokens provided to updateTokens function");
  }

  // Update in-memory variables
  accessToken = newAccessToken;
  refreshToken = newRefreshToken;

  // Update localStorage
  try {
    localStorage.setItem("accessToken", newAccessToken);
    localStorage.setItem("refreshToken", newRefreshToken);
    console.log("Tokens successfully saved to localStorage");
  } catch (storageError) {
    console.error("Failed to save tokens to localStorage:", storageError);
    throw new Error("Failed to save tokens to localStorage");
  }

  console.log("=== updateTokens function completed ===");
};

// Function to verify token update
export const verifyTokenUpdate = () => {
  const storedAccessToken = localStorage.getItem("accessToken");
  const storedRefreshToken = localStorage.getItem("refreshToken");

  console.log("=== Token Verification ===");
  console.log("In-memory access token:", accessToken ? "Present" : "Missing");
  console.log("In-memory refresh token:", refreshToken ? "Present" : "Missing");
  console.log(
    "localStorage access token:",
    storedAccessToken ? "Present" : "Missing"
  );
  console.log(
    "localStorage refresh token:",
    storedRefreshToken ? "Present" : "Missing"
  );

  const tokensMatch =
    accessToken === storedAccessToken && refreshToken === storedRefreshToken;

  console.log("Tokens synchronized:", tokensMatch ? "Yes" : "No");
  console.log("=== End Token Verification ===");

  return tokensMatch;
};

// request interceptor to ensure initial token is attached
proxy.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  // Log public-access requests specifically
  if (config.url?.includes("/auth/public-access")) {
    console.log("=== REQUEST INTERCEPTOR: public-access ===");
    console.log("Request URL:", config.url);
    console.log("Request method:", config.method);
    console.log("Request headers:", config.headers);
    console.log("Request data:", config.data);
    console.log("Request timestamp:", new Date().toISOString());
  }

  // Log refresh-token requests specifically
  if (config.url?.includes("/auth/refresh-token")) {
    console.log("=== REQUEST INTERCEPTOR: refresh-token ===");
    console.log("Request URL:", config.url);
    console.log("Request method:", config.method);
    console.log("Request headers:", config.headers);
    console.log("Request data:", config.data);
    console.log("Request timestamp:", new Date().toISOString());
  }

  // Attach current access token if available, but NOT for refresh-token requests
  if (accessToken && !config.url?.includes("/auth/refresh-token")) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// response interceptor
proxy.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log public-access responses specifically
    if (response.config.url?.includes("/auth/public-access")) {
      console.log("=== RESPONSE INTERCEPTOR: public-access ===");
      console.log("Response status:", response.status);
      console.log("Response headers:", response.headers);
      console.log("Response data:", response.data);
      console.log("Response timestamp:", new Date().toISOString());
    }
    return response;
  },
  async (error: AxiosError) => {
    // Log public-access errors specifically
    if (error.config?.url?.includes("/auth/public-access")) {
      console.log("=== RESPONSE INTERCEPTOR ERROR: public-access ===");
      console.log("Error status:", error.response?.status);
      console.log("Error data:", error.response?.data);
      console.log("Error headers:", error.response?.headers);
      console.log("Error timestamp:", new Date().toISOString());
    }
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Handle 401 errors with token refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // If already refreshing, queue this request
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token) => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              resolve(proxy(originalRequest));
            },
            reject,
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const newToken = await refreshTokenRequest();
        processQueue(null, newToken);

        // Retry the original request with new token
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return proxy(originalRequest);
      } catch (err) {
        processQueue(err, null);
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

// Function to get public access token
export const getPublicAccessToken = async () => {
  try {
    console.log("=== DEBUG: getPublicAccessToken ===");
    console.log("Endpoint:", "/auth/public-access");
    console.log("Request timestamp:", new Date().toISOString());

    const payload = {};
    console.log("Request payload:", payload);;

    const response = await proxy.post("/auth/public-access", payload, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    console.log("=== DEBUG: getPublicAccessToken Response ===");
    console.log("Response status:", response.status);
    console.log("Response headers:", response.headers);
    console.log("Full response:", response);
    console.log("Response data:", response.data);
    console.log("Response success:", response.data?.success);
    console.log("Response statusCode:", response.data?.statusCode);
    console.log("Response message:", response.data?.message);

    // Log token information (without exposing the actual tokens for security)
    if (response.data?.data?.tokens) {
      console.log("Tokens received:", {
        hasAccessToken: !!response.data.data.tokens.accessToken,
        hasRefreshToken: !!response.data.data.tokens.refreshToken,
        accessTokenLength: response.data.data.tokens.accessToken?.length || 0,
        refreshTokenLength: response.data.data.tokens.refreshToken?.length || 0,
      });
    }

    // Update tokens if received
    if (
      response.data?.data?.tokens?.accessToken &&
      response.data?.data?.tokens?.refreshToken
    ) {
      console.log("Updating tokens in localStorage");
      updateTokens(
        response.data.data.tokens.accessToken,
        response.data.data.tokens.refreshToken
      );
      console.log("Tokens updated successfully");
    } else {
      console.warn("No tokens received in response");
    }

    console.log("=== END DEBUG: getPublicAccessToken ===");
    return response.data;
  } catch (error) {
    console.error("=== ERROR: getPublicAccessToken ===");
    console.error("Error getting public access token:", error);
    console.error("Error timestamp:", new Date().toISOString());

    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as any;
      console.error("Error response status:", axiosError.response?.status);
      console.error("Error response data:", axiosError.response?.data);
      console.error("Error response headers:", axiosError.response?.headers);
    }

    if (error && typeof error === "object" && "request" in error) {
      const axiosError = error as any;
      console.error("Request config:", axiosError.config);
    }

    console.error("=== END ERROR: getPublicAccessToken ===");
    throw error;
  }
};

export const checkUserAuth = async (
  token: string
): Promise<AuthCrtlCheckResponse> => {
  try {
    console.log("=== DEBUG: checkUserAuth in proxy ===");
    console.log("Token being used:", token);
    console.log("Endpoint:", "/auth/crtl-user-auth");

    // Create a direct axios request instead of using api instance
    // to avoid the automatic signin behavior
    const response = await proxy.post(
      `/auth/crtl-user-auth`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        timeout: 5000,
      }
    );

    console.log("Full response:", response);
    console.log("Response data:", response.data);
    console.log("Response status:", response.status);

    return response.data;
  } catch (error) {
    console.error("Error checking user auth : ", error);
    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as any;
      console.error("Error response:", axiosError.response?.data);
      console.error("Error status:", axiosError.response?.status);
    }
    throw error;
  }
};

export const verifyOTP = async (
  phone: string,
  otp: string,
  token: string
): Promise<VerifyOTPResponse> => {
  try {
    console.log("=== DEBUG: verifyOTP ===");
    console.log("Phone:", phone);
    console.log("OTP:", otp);
    console.log("Token:", token);

    const response = await proxy.post(
      "/auth/verify-otp",
      {
        phone: formatPhoneNumber(phone),
        otp_code: Number(otp),
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        timeout: 5000,
      }
    );

    console.log("Verify OTP Full Response:", response);
    console.log("Verify OTP Response Data:", response.data);
    console.log("Verify OTP Success:", response.data?.success);
    console.log("Verify OTP Data:", response.data?.data);
    console.log("Verify OTP Tokens:", response.data?.data?.tokens);
    console.log(
      "Verify OTP Access Token:",
      response.data?.data?.tokens?.accessToken
    );

    // Update tokens if received
    if (
      response.data?.data?.tokens?.accessToken &&
      response.data?.data?.tokens?.refreshToken
    ) {
      updateTokens(
        response.data.data.tokens.accessToken,
        response.data.data.tokens.refreshToken
      );
    }

    return response.data as VerifyOTPResponse;
  } catch (error) {
    console.error("Error verifying OTP:", error);
    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as any;
      console.error("Error response:", axiosError.response?.data);
      console.error("Error status:", axiosError.response?.status);
    }
    throw error;
  }
};

export const verifyPassword = async (
  phone: string,
  otp: string,
  token: string
): Promise<VerifyOTPResponse> => {
  try {
    console.log("=== DEBUG: verifyOTP ===");
    console.log("Phone:", phone);
    console.log("OTP:", otp);
    console.log("Token:", token);

    const response = await proxy.post(
      "/auth/crtl-login",
      {
        username: phone,
        password: otp,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        timeout: 5000,
      }
    );

    console.log("Verify OTP Full Response:", response);
    console.log("Verify OTP Response Data:", response.data);
    console.log("Verify OTP Success:", response.data?.success);
    console.log("Verify OTP Data:", response.data?.data);
    console.log("Verify OTP Tokens:", response.data?.data?.tokens);
    console.log(
      "Verify OTP Access Token:",
      response.data?.data?.tokens?.accessToken
    );

    // Update tokens if received
    if (
      response.data?.data?.tokens?.accessToken &&
      response.data?.data?.tokens?.refreshToken
    ) {
      updateTokens(
        response.data.data.tokens.accessToken,
        response.data.data.tokens.refreshToken
      );
    }

    return response.data as VerifyOTPResponse;
  } catch (error) {
    console.error("Error verifying OTP:", error);
    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as any;
      console.error("Error response:", axiosError.response?.data);
      console.error("Error status:", axiosError.response?.status);
    }
    throw error;
  }
};

export default proxy;
