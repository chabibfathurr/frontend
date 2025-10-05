"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Leaf,
  Recycle,
  TreePine,
  Shield,
  LockIcon,
  HomeIcon,
  Eye,
  EyeOff,
} from "lucide-react";
import logo from "@/assets/logo.png";
import Meta from "@/components/Meta";
import { useAuth } from "@/context/AuthContext";
import { useLocalStorage } from "@/context/UseLocalStorage";
import { SuccessMessage } from "@/components/SuccessMessage";
import { Link } from "@tanstack/react-router";
import api from "@/lib/api";

// API Response Status Constants
const API_STATUS = {
  SUCCESS: "0000",
  ERROR: "0001",
  EXPIRED: "0002",
  INVALID: "0003",
} as const;

// API Response Messages
const API_MESSAGES = {
  LOGIN_SUCCESS: "Login berhasil",
  LOGIN_FAILED: "Login gagal",
  INVALID_CREDENTIALS: "Username atau password salah",
  GENERAL_ERROR: "Terjadi kesalahan saat login. Silakan coba lagi.",
  USER_INFO_FETCH_ERROR: "Gagal mengambil informasi pengguna",
} as const;

// LocalStorage Keys
const STORAGE_KEYS = {
  ACCESS_TOKEN: "accessToken",
  REFRESH_TOKEN: "refreshToken",
  TOKEN_EXPIRES_IN: "tokenExpiresIn",
  USER_DATA: "userData",
  IS_AUTHENTICATED: "isAuthenticated",
} as const;

// Zod schema for login form validation
const loginSchema = z.object({
  username: z.string().min(1, "Username harus diisi"),
  password: z.string().min(1, "Password harus diisi"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [step, setStep] = useState<"phone" | "otp" | "password">("phone");
  const [role, setRole] = useState("" as string);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [loginError, setLoginError] = useState<string>("");

  // Redirect authenticated users to Sikompeten page
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      window.location.href = '/sikompeten';
    }
  }, [isAuthenticated, authLoading]);

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const watchedPassword = watch("password");

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true);
    setLoginError("");

    try {
      // Call authentication endpoint
      const loginResponse = await api.post(
        "/auth/logged-in",
        {
          username: data.username,
          password: data.password,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      // Check if login was successful
      if (
        loginResponse.data &&
        loginResponse.data.status === API_STATUS.SUCCESS
      ) {
        // Extract tokens from login response
        // Expected response format:
        // {
        //   "status": "0000",
        //   "msg": "Success",
        //   "data": {
        //     "onboarding": { "complete": false },
        //     "tokens": {
        //       "accessToken": "...",
        //       "refreshToken": "...",
        //       "expiresIn": 1759627695555
        //     }
        //   }
        // }
        const loginData = loginResponse.data.data;
        const { tokens } = loginData;

        // Store tokens in localStorage and sync with API client
        localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken);
        localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
        localStorage.setItem(
          STORAGE_KEYS.TOKEN_EXPIRES_IN,
          tokens.expiresIn.toString()
        );
        localStorage.setItem(STORAGE_KEYS.IS_AUTHENTICATED, "true");

        // Import and use the updateTokens function to sync with API client
        const { updateTokens } = await import("@/lib/api");
        updateTokens(tokens.accessToken, tokens.refreshToken, tokens.expiresIn);

        // Fetch user information after successful login
        // The API client will automatically handle token refresh if needed
        try {
          const userResponse = await api.post('/auth/user-auth', {}, {
            headers: { 'Content-Type': 'application/json' },
          });

          if (userResponse.data && userResponse.data.status === API_STATUS.SUCCESS) {
            // Store user information
            const userData = userResponse.data.data;
            localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));

            // Show success message and redirect
            setIsSuccess(true);
            setTimeout(() => {
              window.location.href = '/sikompeten';
            }, 2000);
          } else {
            setLoginError(API_MESSAGES.USER_INFO_FETCH_ERROR);
          }
        } catch (userError: any) {
          console.error('User info fetch error:', userError);
          setLoginError(API_MESSAGES.USER_INFO_FETCH_ERROR);
        }
      } else {
        // Handle login failure
        const errorMessage =
          loginResponse.data?.msg || API_MESSAGES.INVALID_CREDENTIALS;
        setLoginError(errorMessage);
      }
    } catch (error: any) {
      console.error("Login failed:", error);

      // Handle different types of errors
      if (error?.response?.status === 401) {
        setLoginError(API_MESSAGES.INVALID_CREDENTIALS);
      } else if (error?.response?.data?.msg) {
        setLoginError(error.response.data.msg);
      } else {
        setLoginError(API_MESSAGES.GENERAL_ERROR);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
    } catch (error: any) {
      console.error("Failed:", error);
      alert(error.response.data.message ?? "Gagal. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
    } catch (error) {
      console.error("Failed:", error);
      alert("Gagal. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
    } catch (error) {
      console.error("Failed:", error);
      alert("Gagal. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToPhone = () => {
    setStep("phone");
    setOtp("");
  };

  // Show loading spinner while checking authentication
  if (authLoading) {
    return (
      <>
        <Meta />
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Memverifikasi autentikasi...</p>
          </div>
        </div>
      </>
    );
  }

  // Don't render login form if user is authenticated (redirect will happen)
  if (isAuthenticated) {
    return (
      <>
        <Meta />
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Mengalihkan ke SiKompeten...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Meta />
      <div className="min-h-screen flex">
        {/* Left Side - Welcome Section */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-purple-900 via-purple-800 to-purple-700 relative overflow-hidden">
          {/* Wave Pattern Background */}
          <div className="absolute inset-0">
            {/* Organic flowing wave from bottom-right */}
            <svg
              className="absolute bottom-0 right-0 w-3/4 h-48 opacity-5"
              viewBox="0 0 600 120"
              preserveAspectRatio="none"
            >
              <path
                d="M0,120 C150,80 300,40 450,60 C500,70 550,50 600,80 L600,120 Z"
                fill="rgba(0,0,0,0.12)"
              />
            </svg>

            {/* Curved wave accent from bottom-left */}
            <svg
              className="absolute bottom-0 left-0 w-2/3 h-36 opacity-4"
              viewBox="0 0 400 90"
              preserveAspectRatio="none"
            >
              <path
                d="M0,90 C100,60 200,30 300,45 C350,52 380,40 400,65 L400,90 Z"
                fill="rgba(0,0,0,0.08)"
              />
            </svg>

            {/* Small decorative wave in upper area */}
            <svg
              className="absolute top-1/3 right-1/4 w-1/2 h-24 opacity-3"
              viewBox="0 0 300 60"
              preserveAspectRatio="none"
            >
              <path
                d="M0,60 C75,40 150,20 225,30 C250,35 275,25 300,45 L300,60 Z"
                fill="rgba(0,0,0,0.06)"
              />
            </svg>
          </div>

          {/* Main Content */}
          <div className="relative z-10 flex flex-col justify-center items-center w-full p-12 text-center">
            <div className="mb-8">
              {/* Kemendikbud Logo */}
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-8 mx-auto shadow-2xl p-4">
                <img
                  src={logo}
                  alt="Kemendikbud Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Welcome Text */}
              <h1 className="text-4xl font-bold text-white mb-4">
                Selamat Datang
              </h1>
              <p className="text-xl text-white/90 mb-1">
                Di Laman Program Penyelenggaraan Uji Kompetensi
              </p>
              <p className="text-xl text-white/90 mb-1">
                Oleh Lembaga Sertifikasi Kompetensi
              </p>
              <p className="text-xl text-white/90 mb-1">
                Binaan Direktorat Kursus dan Pelatihan
              </p>
              <p className="text-xl text-white/90 mb-1">
                Direktorat Jenderal Pendidikan
              </p>
              <p className="text-xl text-white/90">Vokasi</p>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
          <div className="w-full max-w-md">
            <div className="lg:hidden text-center mb-8">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 mx-auto shadow-lg p-2">
                <img
                  src={logo}
                  alt="Kemendikbud Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <h1 className="text-2xl font-bold text-purple-600 font-sans">
                Selamat Datang
              </h1>
              <p className="text-sm text-gray-600 mt-2">
                Program Penyelenggaraan Uji Kompetensi
              </p>
            </div>

            {/* Illustration Section */}
            <div className="text-center mb-8">
              <div className="relative inline-block">
                {/* Background shape */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full transform rotate-12 scale-110 opacity-60"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-purple-200 to-purple-300 rounded-full transform -rotate-6 scale-105 opacity-40"></div>

                {/* Computer users illustration */}
                <div className="relative bg-white rounded-full p-8 shadow-lg">
                  <div className="flex items-center justify-center space-x-4">
                    {/* Left person */}
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 bg-blue-400 rounded-full mb-2"></div>
                      <div className="w-6 h-4 bg-gray-300 rounded-sm"></div>
                    </div>

                    {/* Center person */}
                    <div className="flex flex-col items-center">
                      <div className="w-6 h-6 bg-blue-400 rounded-full mb-1"></div>
                      <div className="w-5 h-3 bg-gray-300 rounded-sm"></div>
                    </div>

                    {/* Right person */}
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 bg-blue-400 rounded-full mb-2"></div>
                      <div className="w-6 h-4 bg-gray-300 rounded-sm"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Title with Animation */}
            <div className="text-center mb-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-2 animate-pulse">
                <span className="inline-block animate-bounce">U</span>
                <span
                  className="inline-block animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                >
                  j
                </span>
                <span
                  className="inline-block animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                >
                  i
                </span>
                <span className="inline-block mx-2"></span>
                <span
                  className="inline-block animate-bounce"
                  style={{ animationDelay: "0.3s" }}
                >
                  K
                </span>
                <span
                  className="inline-block animate-bounce"
                  style={{ animationDelay: "0.4s" }}
                >
                  o
                </span>
                <span
                  className="inline-block animate-bounce"
                  style={{ animationDelay: "0.5s" }}
                >
                  m
                </span>
                <span
                  className="inline-block animate-bounce"
                  style={{ animationDelay: "0.6s" }}
                >
                  p
                </span>
                <span
                  className="inline-block animate-bounce"
                  style={{ animationDelay: "0.7s" }}
                >
                  e
                </span>
                <span
                  className="inline-block animate-bounce"
                  style={{ animationDelay: "0.8s" }}
                >
                  t
                </span>
                <span
                  className="inline-block animate-bounce"
                  style={{ animationDelay: "0.9s" }}
                >
                  e
                </span>
                <span
                  className="inline-block animate-bounce"
                  style={{ animationDelay: "1.0s" }}
                >
                  n
                </span>
                <span
                  className="inline-block animate-bounce"
                  style={{ animationDelay: "1.1s" }}
                >
                  s
                </span>
                <span
                  className="inline-block animate-bounce"
                  style={{ animationDelay: "1.2s" }}
                >
                  i
                </span>
              </h1>
              <p className="text-gray-600 text-sm">
                Masukkan Username dan Password anda dibawah ini.
              </p>
            </div>

            <Card className="border-0 shadow-none bg-transparent">
              <CardHeader className="text-center p-0 mb-6">
                <CardTitle className="text-2xl font-bold text-foreground mb-4 hidden">
                  {step === "phone"
                    ? "Masuk ke Sistem"
                    : step == "otp"
                      ? "Verifikasi OTP"
                      : "Password"}
                </CardTitle>
                <CardDescription className="hidden">
                  {step === "phone"
                    ? "Masukkan nomor WhatsApp / Username untuk melanjutkan"
                    : step == "otp"
                      ? `Kode OTP telah dikirim ke ${phoneNumber}`
                      : `Masukkan Password Anda`}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6 p-0">
                {step === "phone" ? (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-2">
                      <Input
                        {...register("username")}
                        type="text"
                        placeholder="Masukan Username Anda disini."
                        className="border-0 border-b-2 border-gray-300 rounded-none bg-transparent px-4 py-3 text-gray-700 placeholder-gray-400 focus:border-purple-500 focus:ring-0 focus:outline-none transition-colors duration-300 caret-gray-700"
                      />
                      {errors.username && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.username.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="relative">
                        <Input
                          {...register("password")}
                          type={showPassword ? "text" : "password"}
                          placeholder="Masukan Password Anda disini..."
                          className="border-0 border-b-2 border-gray-300 rounded-none bg-transparent px-4 py-3 pr-12 text-gray-700 placeholder-gray-400 focus:border-purple-500 focus:ring-0 focus:outline-none transition-colors duration-300 caret-gray-700"
                        />
                        <button
                          type="button"
                          className="absolute right-0 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 transition-colors duration-300"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.password.message}
                        </p>
                      )}
                    </div>

                    {/* Login Error Message */}
                    {loginError && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <p className="text-red-600 text-sm text-center">
                          {loginError}
                        </p>
                      </div>
                    )}

                    {/* Success Message */}
                    {isSuccess && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <p className="text-green-600 text-sm text-center">
                          Login berhasil! Mengalihkan ke SiKompeten...
                        </p>
                      </div>
                    )}

                    {/* Action Links */}
                    <div className="space-y-3 pt-4">
                      <Link
                        to="/pendaftaran"
                        className="block text-sm text-gray-600 hover:text-purple-600 transition-colors duration-300"
                      >
                        Klik disini jika belum memiliki Akun →
                      </Link>
                      <a
                        href="#"
                        className="block text-sm text-gray-600 hover:text-purple-600 transition-colors duration-300"
                      >
                        Klik disini jika Lupa Password →
                      </a>
                    </div>

                    <div className="space-y-3">
                      <Button
                        type="submit"
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300"
                        disabled={isSubmitting || isLoading}
                      >
                        {isSubmitting || isLoading ? (
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Memproses...
                          </div>
                        ) : (
                          <span className="text-lg font-bold tracking-wide">
                            MASUK
                          </span>
                        )}
                      </Button>

                      <Button
                        type="button"
                        variant="outline"
                        className="w-full border-gray-300 text-gray-600 hover:bg-gray-50 hover:border-gray-400 py-3 rounded-lg transition-all duration-300"
                        onClick={() => (window.location.href = "/")}
                      >
                        <div className="flex items-center gap-2">
                          <HomeIcon className="w-4 h-4" />
                          Kembali ke Beranda
                        </div>
                      </Button>
                    </div>
                  </form>
                ) : (
                  <>
                    {role === "pengurus" ? (
                      <>
                        <form onSubmit={handleVerifyOTP} className="space-y-4">
                          {isSuccess && (
                            <SuccessMessage message="Verifikasi OTP berhasil! Mengalihkan ke dashboard..." />
                          )}

                          <div className="space-y-2">
                            <Label htmlFor="otp" className="">
                              Kode OTP
                            </Label>
                            <Input
                              id="otp"
                              type="text"
                              placeholder="Masukkan 6 digit kode OTP"
                              value={otp}
                              onChange={(e) => setOtp(e.target.value)}
                              className="text-center text-lg tracking-widest font-mono"
                              maxLength={6}
                              required
                              disabled={isSuccess}
                            />
                          </div>

                          <Button
                            type="submit"
                            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                            disabled={isLoading || isSuccess}
                          >
                            {isLoading ? (
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                                Memverifikasi...
                              </div>
                            ) : isSuccess ? (
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                                Mengalihkan...
                              </div>
                            ) : (
                              "Verifikasi & Masuk"
                            )}
                          </Button>

                          <div className="flex items-center gap-4">
                            <Separator className="flex-1" />
                            <span className="text-sm text-muted-foreground">
                              atau
                            </span>
                            <Separator className="flex-1" />
                          </div>

                          <Button
                            type="button"
                            variant="outline"
                            className="w-full bg-transparent"
                            onClick={handleBackToPhone}
                            disabled={isSuccess}
                          >
                            Kembali
                          </Button>
                        </form>
                      </>
                    ) : (
                      <>
                        <form onSubmit={handlePassword} className="space-y-4">
                          {isSuccess && (
                            <SuccessMessage message="Login berhasil! Mengalihkan ke dashboard..." />
                          )}

                          <div className="space-y-2">
                            <Label htmlFor="password" className="">
                              Password
                            </Label>
                            <Input
                              id="password"
                              type="password"
                              placeholder="Masukkan password"
                              value={otp}
                              onChange={(e) => setOtp(e.target.value)}
                              className="text-center text-lg tracking-widest font-mono"
                              required
                              disabled={isSuccess}
                            />
                          </div>

                          <Button
                            type="submit"
                            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                            disabled={isLoading || isSuccess}
                          >
                            {isLoading ? (
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                                Memverifikasi...
                              </div>
                            ) : isSuccess ? (
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                                Mengalihkan...
                              </div>
                            ) : (
                              "Verifikasi & Masuk"
                            )}
                          </Button>

                          <div className="flex items-center gap-4">
                            <Separator className="flex-1" />
                            <span className="text-sm text-muted-foreground">
                              atau
                            </span>
                            <Separator className="flex-1" />
                          </div>

                          <Button
                            type="button"
                            variant="outline"
                            className="w-full bg-transparent"
                            onClick={handleBackToPhone}
                            disabled={isSuccess}
                          >
                            Kembali
                          </Button>
                        </form>
                      </>
                    )}
                  </>
                )}

                {/* <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Dengan masuk, Anda menyetujui{" "}
                  <a href="#" className="text-primary hover:underline">
                    Syarat & Ketentuan
                  </a>{" "}
                  dan{" "}
                  <a href="#" className="text-primary hover:underline">
                    Kebijakan Privasi
                  </a>
                </p>
              </div> */}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
