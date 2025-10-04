export interface UserProfile {
  uuid: string;
  name: string;
  bank_sampah: {
    uuid: string;
    name: string;
    logo: string | null;
    file: {
      uuid: string;
      type: string;
    };
  };
  type: string;
}

export interface UserData {
  uuid: string;
  onboarding_type: string;
  step_onboarding: number;
  complete_onboarding: boolean;
  profile: UserProfile;
}

export interface UserCrtlProfile {
  uuid: string;
  name: string;
  bank_sampah: {
    uuid: string;
    name: string;
  };
}

export interface UserCrtlData {
  uuid: string;
  role: string;
  profile: UserCrtlProfile;
}

export interface PublicAccessResponse {
  success: boolean;
  message: string;
  error: any[];
  data: {
    app: {
      version: string;
      force_update: boolean;
    };
    tokens: {
      accessToken: string;
      refreshToken: string;
      expiresIn: number;
    };
  };
}

export interface VerifyOTPResponse {
  success: boolean;
  message: string;
  error: any[];
  data: {
    tokens: {
      accessToken: string;
      refreshToken: string;
      expiresIn: number;
    };
  };
}

export interface AuthCheckResponse {
  success: boolean;
  statusCode: string;
  message: string;
  data: UserData;
}

export interface AuthCrtlCheckResponse {
  success: boolean;
  statusCode: string;
  message: string;
  data: UserCrtlData;
}

export type AuthContextType = {
  isAuthenticated: boolean;
  token: string | null;
  user: UserCrtlData | null;
  loading: boolean;
  fetchUser: (newToken?: string | null) => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<boolean>;
  setIntendedUrl: (url: string) => void;
  getIntendedUrl: () => string | null;
  clearIntendedUrl: () => void;
  redirectAfterLogin: () => void;
};
