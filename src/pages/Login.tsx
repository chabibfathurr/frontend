"use client";

import type React from "react";

import { useState } from "react";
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
import { Leaf, Recycle, TreePine, Shield, LockIcon } from "lucide-react";
import logo from "@/assets/logo.png";
import Meta from "@/components/Meta";
import { useAuth } from "@/context/AuthContext";
import { useLocalStorage } from "@/context/UseLocalStorage";
import { SuccessMessage } from "@/components/SuccessMessage";

export default function LoginPage() {
  const [step, setStep] = useState<"phone" | "otp" | "password">("phone");
  const [role, setRole] = useState("" as string);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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

  return (
    <>
      <Meta />
      <div className="min-h-screen flex">
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary/10 via-secondary/5 to-primary/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/10" />

          <div className="absolute top-20 left-20 text-primary/20">
            <Leaf size={120} />
          </div>
          <div className="absolute top-40 right-32 text-secondary/20">
            <Recycle size={80} />
          </div>
          <div className="absolute bottom-32 left-32 text-primary/20">
            <TreePine size={100} />
          </div>

          {/* Main Content */}
          <div className="relative z-10 flex flex-col justify-center items-center w-full p-12 text-center">
            <div className="mb-8">
              <div className="w-32 h-32 bg-secondary rounded-full flex items-center justify-center px-4 mb-6 mx-auto shadow-2xl">
                {/* <Recycle size={64} className="text-primary-foreground" /> */}
                <img src={logo} alt="Bank Sampah Digital" />
              </div>
              <h1 className="text-4xl font-bold text-primary mb-4 font-sans">
                Bank Sampah Digital
              </h1>
              <p className="text-xl text-muted-foreground max-w-md">
                {import.meta.env.VITE_PAGE_DESCRIPTION}
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 gap-4 max-w-sm">
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Leaf size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    Ramah Lingkungan
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Kurangi limbah, tingkatkan nilai
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Shield size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    Aman & Terpercaya
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Transaksi yang aman dan transparan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
          <div className="w-full max-w-md">
            <div className="lg:hidden text-center mb-8">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mb-4 mx-auto">
                <Recycle size={32} className="text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-primary font-sans">
                Bank Sampah Digital
              </h1>
            </div>

            <Card className="border-border shadow-lg py-6">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-foreground mb-4">
                  {step === "phone"
                    ? "Masuk ke Dashboard"
                    : step == "otp"
                      ? "Verifikasi OTP"
                      : "Password"}
                </CardTitle>
                <CardDescription className="">
                  {step === "phone"
                    ? "Masukkan nomor WhatsApp / Username untuk melanjutkan"
                    : step == "otp"
                      ? `Kode OTP telah dikirim ke ${phoneNumber}`
                      : `Masukkan Password Anda`}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {step === "phone" ? (
                  <form onSubmit={handleSendOTP} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="">
                        Nomor WhatsApp / Username
                      </Label>
                      <Input
                        id="phone"
                        type="text"
                        placeholder="08xxxxxxxxxx / abc"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className=""
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                          Mengirim OTP...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <LockIcon size={18} />
                          Lanjut
                        </div>
                      )}
                    </Button>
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
