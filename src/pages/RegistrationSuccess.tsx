import React, { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle, HomeIcon, Mail, Phone, User, CreditCard, Calendar, Users } from "lucide-react";

interface RegistrationData {
  nama_lengkap: string;
  email: string;
  no_hp: string;
  nik: string;
  kewarganegaraan: string;
  jenis_kelamin: string;
  tanggal_lahir: string;
  timestamp: string;
}

export default function RegistrationSuccess() {
  const [registrationData, setRegistrationData] =
    useState<RegistrationData | null>(null);

  useEffect(() => {
    // Get registration data from localStorage
    const storedData = localStorage.getItem("registrationData");
    if (storedData) {
      try {
        const data = JSON.parse(storedData);
        setRegistrationData(data);
        // Clear the stored data after displaying
        localStorage.removeItem("registrationData");
      } catch (error) {
        console.error("Error parsing registration data:", error);
      }
    }
  }, []);

  const formatDate = (timestamp: string) => {
    try {
      const date = new Date(timestamp);
      return date.toLocaleDateString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (error) {
      return "Tanggal tidak tersedia";
    }
  };

  const maskNIK = (nik: string) => {
    if (!nik || nik.length < 6) return nik;
    const firstThree = nik.substring(0, 3);
    const lastThree = nik.substring(nik.length - 3);
    const middleAsterisks = '*'.repeat(nik.length - 6);
    return `${firstThree}${middleAsterisks}${lastThree}`;
  };

  return (
    <div>
      <div className="w-full bg-center bg-no-repeat bg-cover mb-0">
        <div className="backdrop-blur-sm bg-white/0">
          <div className="mx-auto px-6 py-10 text-center">
            <h1 className="text-xl md:text-3xl lg:text-4xl font-extrabold text-primary drop-shadow-md">
              PENDAFTARAN BERHASIL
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
              PENDAFTARAN BERHASIL
            </span>
          </div>
        </div>
      </div>

      <div className="container mx-auto py-8 px-36">
        <div className="bg-white rounded-lg shadow p-8 max-w-2xl mx-auto">
          {/* Success Icon */}
          <div className="text-center mb-8">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-600 mb-2">
              Pendaftaran Berhasil!
            </h2>
            <p className="text-gray-600">
              Terima kasih telah mendaftar. Data Anda telah berhasil disimpan.
            </p>
          </div>

          {/* Registration Details */}
          {registrationData && (
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                Detail Pendaftaran
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Nama Lengkap</p>
                    <p className="font-medium text-gray-800">
                      {registrationData.nama_lengkap}
                    </p>
                  </div>
                </div>

                {registrationData.nik && (
                  <div className="flex items-start gap-3">
                    <CreditCard className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600">NIK</p>
                      <p className="font-medium text-gray-800">
                        {maskNIK(registrationData.nik)}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Kewarganegaraan</p>
                    <p className="font-medium text-gray-800">
                      {registrationData.kewarganegaraan === 'WNI' ? 'Warga Negara Indonesia (WNI)' : 'Warga Negara Asing (WNA)'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Tanggal Lahir</p>
                    <p className="font-medium text-gray-800">
                      {registrationData.tanggal_lahir}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Jenis Kelamin</p>
                    <p className="font-medium text-gray-800">
                      {registrationData.jenis_kelamin === 'L' ? 'Laki-Laki' : 'Perempuan'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-medium text-gray-800">
                      {registrationData.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Nomor HP</p>
                    <p className="font-medium text-gray-800">
                      {registrationData.no_hp}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Tanggal Pendaftaran</p>
                    <p className="font-medium text-gray-800">
                      {formatDate(registrationData.timestamp)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Next Steps */}
          <div className="bg-blue-50 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold mb-3 text-blue-800">
              Langkah Selanjutnya
            </h3>
            <ul className="space-y-2 text-sm text-blue-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span>
                  Anda akan menerima email konfirmasi di alamat email yang
                  terdaftar
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span>
                  Tim kami akan menghubungi Anda melalui WhatsApp untuk
                  informasi lebih lanjut
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span>
                  Pastikan untuk memeriksa email dan WhatsApp secara berkala
                </span>
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded shadow hover:brightness-90 transition-all"
            >
              <HomeIcon className="w-4 h-4" />
              Kembali ke Beranda
            </Link>

            <Link
              to="/pendaftaran"
              className="flex items-center justify-center gap-2 bg-gray-500 text-white font-semibold px-6 py-3 rounded shadow hover:brightness-90 transition-all"
            >
              Daftar Lagi
            </Link>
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
