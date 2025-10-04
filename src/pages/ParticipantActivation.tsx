import React, { useEffect, useState } from "react";
import { Link, useParams } from "@tanstack/react-router";
import {
  CheckCircle,
  XCircle,
  HomeIcon,
  Clock,
  Mail,
  Phone,
} from "lucide-react";
import api from "@/lib/api";

type ActivationStatus = "loading" | "success" | "expired" | "error";

interface ActivationData {
  nama_lengkap: string;
  email: string;
  no_hp: string;
  status: string;
  message: string;
}

export default function ParticipantActivation() {
  const { uuid } = useParams({ from: "/peserta/$uuid" });
  const [activationStatus, setActivationStatus] =
    useState<ActivationStatus>("loading");
  const [activationData, setActivationData] = useState<ActivationData | null>(
    null
  );
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    const activateParticipant = async () => {
      try {
        setActivationStatus("loading");

        // Call activation endpoint with UUID
        const response = await api.post(
          `/peserta/activate/${uuid}`,
          {},
          {
            headers: { "Content-Type": "application/json" },
          }
        );

        if (response.data) {
          setActivationData(response.data);

          // Check if activation was successful or expired
          if (
            response.data.status === "success" ||
            response.data.status === "activated"
          ) {
            setActivationStatus("success");
          } else if (response.data.status === "expired") {
            setActivationStatus("expired");
          } else {
            setActivationStatus("error");
            setErrorMessage(response.data.message || "Aktivasi gagal");
          }
        }
      } catch (error: any) {
        console.error("Activation error:", error);

        // Check if it's an expired error
        if (
          error?.response?.status === 410 ||
          error?.response?.data?.status === "expired" ||
          error?.response?.data?.message?.toLowerCase().includes("expired")
        ) {
          setActivationStatus("expired");
          setErrorMessage(
            error?.response?.data?.message || "Link aktivasi telah kedaluwarsa"
          );
        } else {
          setActivationStatus("error");
          setErrorMessage(
            error?.response?.data?.message ||
              error?.message ||
              "Terjadi kesalahan saat mengaktifkan akun. Silakan coba lagi."
          );
        }
      }
    };

    if (uuid) {
      activateParticipant();
    } else {
      setActivationStatus("error");
      setErrorMessage("UUID tidak valid");
    }
  }, [uuid]);

  const renderContent = () => {
    switch (activationStatus) {
      case "loading":
        return (
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
            <h2 className="text-2xl font-bold text-gray-600 mb-2">
              Memproses Aktivasi...
            </h2>
            <p className="text-gray-600">
              Mohon tunggu sebentar, kami sedang memproses aktivasi akun Anda.
            </p>
          </div>
        );

      case "success":
        return (
          <div className="text-center">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-600 mb-2">
              Aktivasi Berhasil!
            </h2>
            <p className="text-gray-600 mb-6">
              {activationData?.message ||
                "Akun Anda telah berhasil diaktifkan. Anda sekarang dapat mengakses semua fitur."}
            </p>

            {activationData && (
              <div className="bg-green-50 rounded-lg p-6 mb-8 text-left">
                <h3 className="text-lg font-semibold mb-4 text-green-800">
                  Detail Akun
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600">Nama Lengkap</p>
                      <p className="font-medium text-gray-800">
                        {activationData.nama_lengkap}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium text-gray-800">
                        {activationData.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600">Nomor HP</p>
                      <p className="font-medium text-gray-800">
                        {activationData.no_hp}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-blue-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold mb-3 text-blue-800">
                Langkah Selanjutnya
              </h3>
              <ul className="space-y-2 text-sm text-blue-700 text-left">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>
                    Anda dapat login menggunakan email dan password yang telah
                    dibuat
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>
                    Periksa email Anda untuk informasi login dan panduan
                    selanjutnya
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>Hubungi tim support jika mengalami kesulitan</span>
                </li>
              </ul>
            </div>
          </div>
        );

      case "expired":
        return (
          <div className="text-center">
            <Clock className="w-20 h-20 text-orange-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-orange-600 mb-2">
              Link Kedaluwarsa
            </h2>
            <p className="text-gray-600 mb-6">
              {errorMessage ||
                "Maaf, link aktivasi ini telah kedaluwarsa. Link aktivasi hanya berlaku dalam waktu tertentu."}
            </p>

            <div className="bg-orange-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold mb-3 text-orange-800">
                Yang Dapat Anda Lakukan
              </h3>
              <ul className="space-y-2 text-sm text-orange-700 text-left">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>Daftar ulang dengan data yang sama</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>
                    Periksa email Anda untuk link aktivasi yang lebih baru
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>Hubungi tim support untuk bantuan lebih lanjut</span>
                </li>
              </ul>
            </div>
          </div>
        );

      case "error":
        return (
          <div className="text-center">
            <XCircle className="w-20 h-20 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-red-600 mb-2">
              Aktivasi Gagal
            </h2>
            <p className="text-gray-600 mb-6">{errorMessage}</p>

            <div className="bg-red-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold mb-3 text-red-800">
                Solusi yang Dapat Dicoba
              </h3>
              <ul className="space-y-2 text-sm text-red-700 text-left">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Pastikan link yang Anda klik sudah benar</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Coba refresh halaman ini</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Hubungi tim support jika masalah berlanjut</span>
                </li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const getActionButtons = () => {
    const buttons = [];

    // Home button for all states
    buttons.push(
      <Link
        key="home"
        to="/"
        className="flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded shadow hover:brightness-90 transition-all"
      >
        <HomeIcon className="w-4 h-4" />
        Kembali ke Beranda
      </Link>
    );

    // Additional buttons based on status
    if (activationStatus === "expired" || activationStatus === "error") {
      buttons.push(
        <Link
          key="register"
          to="/pendaftaran"
          className="flex items-center justify-center gap-2 bg-gray-500 text-white font-semibold px-6 py-3 rounded shadow hover:brightness-90 transition-all"
        >
          Daftar Ulang
        </Link>
      );
    }

    if (activationStatus === "success") {
      buttons.push(
        <Link
          key="login"
          to="/login"
          className="flex items-center justify-center gap-2 bg-green-600 text-white font-semibold px-6 py-3 rounded shadow hover:brightness-90 transition-all"
        >
          Login Sekarang
        </Link>
      );
    }

    return buttons;
  };

  return (
    <div>
      <div className="w-full bg-center bg-no-repeat bg-cover mb-0">
        <div className="backdrop-blur-sm bg-white/0">
          <div className="mx-auto px-6 py-20 text-center">
            <h1 className="text-xl md:text-3xl lg:text-4xl font-extrabold text-primary drop-shadow-md">
              AKTIVASI AKUN PESERTA
            </h1>
          </div>
        </div>
      </div>

      <div className="flex justify-start px-72">
        <div className="mt-0 px-36 flex justify-start">
          <div className="bg-gray-50 px-4 py-2 inline-flex items-center gap-3">
            <Link
              to="/"
              className="text-sm font-semibold text-gray-700 hover:underline"
            >
              <span className="text-primary font-bold underline">BERANDA</span>
            </Link>
            <span className="text-sm font-medium text-gray-400">/</span>
            <span className="text-sm font-medium text-gray-400">
              AKTIVASI AKUN
            </span>
          </div>
        </div>
      </div>

      <div className="container mx-auto py-8 px-36">
        <div className="bg-white rounded-lg shadow p-8 max-w-2xl mx-auto">
          {renderContent()}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            {getActionButtons()}
          </div>

          {/* Contact Information */}
          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-600 mb-2">
              Butuh bantuan? Hubungi kami:
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
              <span className="text-gray-600">
                📧 Email: info@kemendikbud.go.id
              </span>
              <span className="text-gray-600">
                📱 WhatsApp: +62 812-3456-7890
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
