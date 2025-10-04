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

// API Response Status Constants
const API_STATUS = {
  SUCCESS: "0000",
  ERROR: "0001",
  EXPIRED: "0002",
  INVALID: "0003",
} as const;

// API Response Messages
const API_MESSAGES = {
  SUCCESS: "Success",
  USER_ACTIVATED: "User activated successfully",
  ACTIVATION_FAILED: "Aktivasi gagal",
  LINK_EXPIRED: "Link aktivasi telah kedaluwarsa",
  INVALID_UUID: "UUID tidak valid",
  GENERAL_ERROR: "Terjadi kesalahan saat mengaktifkan akun. Silakan coba lagi.",
} as const;

interface ActivationData {
  status: string;
  msg: string;
  data: {
    message: string;
    verified: boolean;
    user_uuid: string;
    peserta_uuid: string;
    peserta_name: string;
  };
  // Legacy fields for backward compatibility
  nama_lengkap?: string;
  email?: string;
  no_hp?: string;
  message?: string;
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
          `/peserta/activate/new-user`,
          { uuid: uuid },
          {
            headers: { "Content-Type": "application/json" },
          }
        );

        if (response.data) {
          setActivationData(response.data);

          // Check if activation was successful based on the new endpoint response
          if (response.data.status === API_STATUS.SUCCESS) {
            setActivationStatus("success");
          } else {
            setActivationStatus("error");
            setErrorMessage(
              response.data.msg || API_MESSAGES.ACTIVATION_FAILED
            );
          }
        }
      } catch (error: any) {
        console.error("Activation error:", error);

        // Check if it's an expired error or other error types
        if (
          error?.response?.status === 410 ||
          error?.response?.data?.status === API_STATUS.EXPIRED ||
          error?.response?.data?.status === "expired" ||
          error?.response?.data?.msg?.toLowerCase().includes("expired") ||
          error?.response?.data?.msg?.toLowerCase().includes("kedaluwarsa")
        ) {
          setActivationStatus("expired");
          setErrorMessage(
            error?.response?.data?.msg || API_MESSAGES.LINK_EXPIRED
          );
        } else {
          setActivationStatus("error");
          setErrorMessage(
            error?.response?.data?.msg ||
              error?.response?.data?.message ||
              error?.message ||
              API_MESSAGES.GENERAL_ERROR
          );
        }
      }
    };

    if (uuid) {
      activateParticipant();
    } else {
      setActivationStatus("error");
      setErrorMessage(API_MESSAGES.INVALID_UUID);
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
              {activationData?.data?.message ||
                activationData?.msg ||
                API_MESSAGES.USER_ACTIVATED}
            </p>

            {/* Show additional activation details if available */}
            {activationData?.data && (
              <div className="bg-green-50 rounded-lg p-4 mb-6 flex items-center justify-center">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-green-700">
                    Status:{" "}
                    {activationData.data.verified
                      ? "Terverifikasi"
                      : "Belum Terverifikasi"}
                  </span>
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
