import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api, { initializeApi, setAccessTokens } from "@/lib/api";
import {
  AuthContextType,
  UserData,
  AuthCheckResponse,
  UserCrtlData,
} from "@/type/AuthContext";
import { checkUserAuth, getPublicAccessToken } from "@/lib/api";
import { useLocalStorage } from "@/context//UseLocalStorage";

// Helper functions for intended URL management
const getIntendedUrl = (): string | null => {
  return localStorage.getItem("intendedUrl");
};

const setIntendedUrl = (url: string): void => {
  localStorage.setItem("intendedUrl", url);
};

const clearIntendedUrl = (): void => {
  localStorage.removeItem("intendedUrl");
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [token, setToken] = useLocalStorage("accessToken", null);
  const [refreshToken, setRefreshToken] = useLocalStorage("refreshToken", null);
  const [user, setUser] = useState<UserCrtlData | null>(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!token && !!user;

  /** Get public access token */
  const getPublicToken = async () => {
    try {
      const response = await getPublicAccessToken();

      const tokens = response?.data?.tokens;

      if (!tokens?.accessToken) {
        throw new Error("No access token received from public access");
      }

      setToken(tokens.accessToken);
      setRefreshToken(tokens.refreshToken);
  // Sync module-level tokens in api.ts
  setAccessTokens(tokens.accessToken, tokens.refreshToken);

      // Wait a bit for state to update
      await new Promise((resolve) => setTimeout(resolve, 100));

      return tokens.accessToken;
    } catch (err) {
      // console.error("getPublicToken failed", err);
      throw err;
    }
  };

  /** Check user authentication */
  const checkAuth = async (): Promise<boolean> => {
    try {
      if (!token) {
        console.log("No token provided to checkAuth");
        return false;
      }

      const authResponse = await checkUserAuth(token);

      // console.log("auth response : ", authResponse);

      if (authResponse.success && authResponse.data) {
        setUser(authResponse.data);
        return true;
      }

      return false;
    } catch (err) {
      return false;
    }
  };

  /** Fetch user data and authenticate */
  const fetchUser = async (newToken?: string | null) => {
    try {
      setLoading(true);

      // Use the provided token or get from localStorage to ensure we have the latest token
      const currentToken =
        newToken || token || localStorage.getItem("accessToken");
      // const currentToken = newToken;

      // console.log("=== DEBUG: fetchUser ===");
      // console.log("newToken provided:", newToken);
      // console.log("newToken type:", typeof newToken);
      // console.log("newToken length:", newToken?.length);
      // console.log("current state token:", token);
      // console.log("localStorage token:", localStorage.getItem("accessToken"));
      // console.log("using token:", currentToken);
      // console.log("using token type:", typeof currentToken);
      // console.log("using token length:", currentToken?.length);

      if (!currentToken) {
        console.log("No token available, getting public token...");
        const tok = await getPublicToken();
        // ensure api module is synced
        setAccessTokens(tok || null, localStorage.getItem("refreshToken"));
        return;
      }

      // Check auth with the current token
      const isAuth = await checkAuthWithToken(currentToken);

      // console.log("CHECK AUTH : ", isAuth);

      if (!isAuth) {
        console.log("isAuthenticated XX : ", isAuthenticated);
      }
    } catch (err) {
      // console.error("fetchUser error:", err);
      logout();
    } finally {
      setLoading(false);
    }
  };

  /** Check user authentication with specific token */
  const checkAuthWithToken = async (authToken: string): Promise<boolean> => {
    try {
      // console.log("=== DEBUG: checkAuthWithToken ===");
      // console.log("Using token:", authToken);

      if (!authToken) {
        console.log("No token provided to checkAuthWithToken");
        return false;
      }

      const authResponse = await checkUserAuth(authToken);

      // console.log("auth response : ", authResponse);

      if (authResponse.success && authResponse.data) {
        // console.log(
        //   "Authentication successful, setting user:",
        //   authResponse.data
        // );
        setUser(authResponse.data);
        return true;
      }

      console.log("Authentication failed - no success or no data");
      return false;
    } catch (err) {
      console.error("checkAuthWithToken error:", err);
      return false;
    }
  };

  /** Logout & cleanup */
  const logout = () => {
    setToken(null);
    setUser(null);
    clearIntendedUrl();
    // ensure api module is synced
    setAccessTokens(null, null);
    
    // Clear authentication and user data from localStorage
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("tokenExpiresIn");
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userData");
  };

  /** Redirect after successful login */
  const redirectAfterLogin = () => {
    const intendedUrl = getIntendedUrl();
    if (intendedUrl && intendedUrl !== "/ukompetensi") {
      clearIntendedUrl();
      window.location.href = intendedUrl;
    } else {
      window.location.href = "/sikompeten";
    }
  };

  /** Initialize API and auto login if no token or user */
  useEffect(() => {
    const initializeApp = async () => {
      try {
        // First, ensure API is initialized with a token
        console.log("🚀 Initializing app...");
        console.log("🔍 Current token:", token);
        console.log("🔍 Current user:", user);
        console.log("🔍 Current isAuthenticated:", isAuthenticated);
        
        await initializeApi();

        // Check if we have stored user data from login
        const storedUserData = localStorage.getItem("userData");
        if (storedUserData && token) {
          try {
            const parsedUserData = JSON.parse(storedUserData);
            console.log("🔍 Found stored user data:", parsedUserData);
            
            // Transform stored data to match UserCrtlData interface
            const transformedUserData = {
              uuid: parsedUserData.uuid,
              role: "peserta",
              profile: {
                uuid: parsedUserData.uuid,
                name: "User", // Default name
                bank_sampah: {
                  uuid: parsedUserData.uuid,
                  name: "Default Bank Sampah"
                }
              },
              complete_onboarding: parsedUserData.complete_onboarding
            };
            
            setUser(transformedUserData);
            console.log("✅ Set user from stored data:", transformedUserData);
            setLoading(false);
            return;
          } catch (parseError) {
            console.error("❌ Failed to parse stored user data:", parseError);
          }
        }

        // If no stored user data, fetch user data
        if (!user && loading) {
          await fetchUser(token);
        } else if (user) {
          setLoading(false);
        }
      } catch (error) {
        console.error("❌ Failed to initialize app:", error);
        setLoading(false);
      }
    };

    initializeApp();
  }, []); // Empty dependency array - only run on mount

  /** Memoized context value */
  const value = useMemo(
    () => ({
      isAuthenticated,
      token,
      user,
      loading,
      fetchUser,
      logout,
      checkAuth,
      setIntendedUrl,
      getIntendedUrl,
      clearIntendedUrl,
      redirectAfterLogin,
    }),
    [isAuthenticated, token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/** Hook */
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
