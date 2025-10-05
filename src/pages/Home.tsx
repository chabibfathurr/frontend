import { useEffect, useState } from "react";
import Meta from "@/components/Meta";
import {
  FileCheck,
  Lock,
  LockIcon,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useAuth } from "@/context/AuthContext";
import Header from "@/components/Header";

function HomePage() {
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    // Log auth state; AuthProvider is responsible for fetching the user on app init
    console.log("HOME : ", isAuthenticated);
  }, [isAuthenticated, user]);

  return (
    <div className="">
      <Meta />

      {/* <div className="absolute top-10 left-10 w-3 h-3 rounded-full bg-card opacity-60" />
      <div className="absolute top-32 left-32 w-2 h-2 rounded-full bg-card opacity-40" />
      <div className="absolute top-20 right-40 w-4 h-4 rounded-full bg-card opacity-50" />
      <div className="absolute bottom-32 left-20 w-3 h-3 rounded-full bg-card opacity-60" />
      <div className="absolute bottom-20 right-32 w-2 h-2 rounded-full bg-card opacity-40" />
      <div className="absolute top-1/2 left-10 w-2 h-2 rounded-full bg-card opacity-50" />
      <div className="absolute top-1/3 right-20 w-3 h-3 rounded-full bg-card opacity-60" /> */}

      {/* Decorative shapes */}
      {/* <div className="absolute top-40 right-10 w-8 h-8 rotate-45 border-2 border-card opacity-30" />
      <div className="absolute bottom-40 left-40 w-6 h-6 rotate-12 border-2 border-card opacity-25" /> */}

      <div className="w-full text-center space-y-8 relative z-10">
        {/* Icon decoration */}
        <div className="flex justify-center mb-6 mt-12">
          <div className="relative">
            <Sparkles className="w-12 h-12 text-primary animate-pulse" />
          </div>
        </div>

        {/* Main heading */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight text-balance">
            PROGRAM PENYELENGGARAAN
            <br />
            UJI KOMPETENSI
          </h1>

          <p className="text-base md:text-lg lg:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed text-pretty px-4">
            Uji kompetensi diselenggarakan oleh Lembaga Sertifikasi Kompetensi
            (LSK) yang diikuti oleh peserta didik kursus dan pelatihan serta
            warga masyarakat yang belajar mandiri.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-col gap-4 justify-center items-center pt-6">
          <Button
            size="lg"
            className="w-full sm:w-auto bg-primary hover:bg-accent shadow-lg hover:shadow-xl transition-all duration-300 text-base md:text-lg px-8 py-6 rounded-xl font-medium"
            onClick={() => {
              if (isAuthenticated) {
                window.location.href = "/sikompeten";
              } else {
                window.location.href = "/login";
              }
            }}
          >
            <LockKeyhole className="w-5 h-5 mr-2" />
            Klik disini untuk Akses Sistem Informasi Uji Kompetensi!
          </Button>

          <Link to="/pendaftaran" className="w-full sm:w-auto">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-primary hover:bg-accent shadow-lg hover:shadow-xl transition-all duration-300 text-base md:text-lg px-8 py-6 rounded-xl font-medium"
            >
              <UserPlus className="w-5 h-5 mr-2" />
              Klik disini untuk Melakukan Pendaftaran!
            </Button>
          </Link>
        </div>

        {/* Additional info */}
        <div className="pt-8 pb-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <FileCheck className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Sertifikasi Resmi
            </h3>
            <p className="text-sm text-muted-foreground">
              Dapatkan sertifikat kompetensi yang diakui secara nasional
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <UserPlus className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Pendaftaran Mudah
            </h3>
            <p className="text-sm text-muted-foreground">
              Proses pendaftaran yang cepat dan sederhana
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Standar Nasional
            </h3>
            <p className="text-sm text-muted-foreground">
              Mengikuti standar kompetensi kerja nasional Indonesia
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
