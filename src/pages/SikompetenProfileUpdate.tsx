import React, { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Save,
  MapPin,
  Camera,
  Lock,
  ChevronRight as ChevronRightIcon,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Meta from "@/components/Meta";
import api from "@/lib/api";

// Interface for API response
interface ProfileData {
  uuid: string;
  nama_lengkap: string;
  kewarganegaraan: string;
  nik: string;
  tanggal_lahir: string;
  jenis_kelamin: string;
  no_hp: string;
  email: string;
  status: string;
}

export default function SikompetenProfileUpdatePage() {
  const [formData, setFormData] = useState({
    kewarganegaraan: "",
    nik: "",
    namaLengkap: "",
    tempatLahir: "",
    tanggalLahir: "",
    jenisKelamin: "",
    nomorHp: "",
    alamatEmail: "",
    provinsi: "",
    kabupaten: "",
    tingkatPendidikan: "",
    alamatRumah: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [location, setLocation] = useState<{
    latitude: number | null;
    longitude: number | null;
    address: string;
  }>({
    latitude: null,
    longitude: null,
    address: "",
  });

  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  // Function to mask NIK (show first 3 and last 3 digits)
  const maskNIK = (nik: string): string => {
    if (!nik || nik.length < 6) return nik;
    const firstThree = nik.substring(0, 3);
    const lastThree = nik.substring(nik.length - 3);
    const middleAsterisks = '*'.repeat(nik.length - 6);
    return `${firstThree}${middleAsterisks}${lastThree}`;
  };

  // Fetch profile data on component mount
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await api.get('/peserta/informasi/detail');
        
        if (response.data && response.data.status === "0000") {
          const profileData: ProfileData = response.data.data;
          
          // Map API response to form data
          setFormData({
            kewarganegaraan: profileData.kewarganegaraan || "",
            nik: profileData.nik || "",
            namaLengkap: profileData.nama_lengkap || "",
            tempatLahir: "", // Not provided by API, keep empty for user input
            tanggalLahir: profileData.tanggal_lahir || "",
            jenisKelamin: profileData.jenis_kelamin || "",
            nomorHp: profileData.no_hp || "",
            alamatEmail: profileData.email || "",
            provinsi: "", // Not provided by API, keep empty for user input
            kabupaten: "", // Not provided by API, keep empty for user input
            tingkatPendidikan: "", // Not provided by API, keep empty for user input
            alamatRumah: "", // Not provided by API, keep empty for user input
          });
        } else {
          setError("Gagal memuat data profil");
        }
      } catch (err) {
        console.error("Error fetching profile data:", err);
        setError("Terjadi kesalahan saat memuat data profil");
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation tidak didukung oleh browser ini.");
      return;
    }

    setIsLoadingLocation(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({
          latitude,
          longitude,
          address: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
        });
        setIsLoadingLocation(false);

        // Show confirmation that user should be at home
        alert(
          "Koordinat lokasi berhasil diambil. Pastikan Anda sedang berada di rumah saat melakukan pengambilan koordinat ini."
        );
      },
      (error) => {
        console.error("Error getting location:", error);
        alert(
          "Gagal mengambil lokasi. Pastikan GPS aktif dan izin lokasi diberikan."
        );
        setIsLoadingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", { ...formData, location });
    // Handle form submission here
    alert("Profile berhasil disimpan!");
  };

  // Show loading state
  if (loading) {
    return (
      <>
        <Meta />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Memuat data profil...</p>
          </div>
        </div>
      </>
    );
  }

  // Show error state
  if (error) {
    return (
      <>
        <Meta />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
              <p className="text-red-600 font-medium mb-4">{error}</p>
              <Button 
                onClick={() => window.location.reload()} 
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Coba Lagi
              </Button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Meta />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumbs */}
          <nav className="mb-6">
            <ol className="flex items-center space-x-2 text-sm text-gray-500">
              <li>
                <Link
                  to="/sikompeten"
                  className="flex items-center hover:text-purple-600 transition-colors"
                >
                  <Home className="w-4 h-4 mr-1" />
                  SiKompeten
                </Link>
              </li>
              <li>
                <ChevronRightIcon className="w-4 h-4" />
              </li>
              <li className="text-gray-900 font-medium">Update Profile</li>
            </ol>
          </nav>

          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Update Profile</h1>
          </div>

          {/* Action Buttons at Top */}
          <div className="flex gap-4 mb-6">
            <Button variant="outline" className="flex items-center gap-2">
              <Camera className="w-4 h-4" />
              Ubah Pas Poto
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              Ubah Password
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Main Form - Two Columns */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  Informasi Pribadi
                </CardTitle>
                <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-600 font-medium">
                    ⚠️ Jangan Berikan Informasi pribadi Anda kepada orang lain, termasuk tim support kami
                  </p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="kewarganegaraan">Kewarganegaraan *</Label>
                      <Input
                        id="kewarganegaraan"
                        value={formData.kewarganegaraan}
                        readOnly
                        className="bg-gray-50 cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <Label htmlFor="nik">Nomor Induk Kependudukan *</Label>
                      <Input
                        id="nik"
                        value={maskNIK(formData.nik)}
                        readOnly
                        className="bg-gray-50 cursor-not-allowed"
                        maxLength={16}
                      />
                    </div>

                    <div>
                      <Label htmlFor="jenisKelamin">Jenis Kelamin *</Label>
                      <select
                        id="jenisKelamin"
                        value={formData.jenisKelamin}
                        disabled
                        className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 cursor-not-allowed"
                      >
                        <option value="Laki-laki">Laki-laki</option>
                        <option value="Perempuan">Perempuan</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="nomorHp">Nomor HP *</Label>
                      <Input
                        id="nomorHp"
                        value={formData.nomorHp}
                        readOnly
                        className="bg-gray-50 cursor-not-allowed"
                        type="tel"
                      />
                    </div>

                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="namaLengkap">
                        Nama Lengkap (sesuai KTP) *
                      </Label>
                      <Input
                        id="namaLengkap"
                        value={formData.namaLengkap}
                        readOnly
                        className="bg-gray-50 cursor-not-allowed"
                      />
                    </div>


                    <div>
                      <Label htmlFor="tanggalLahir">
                        Tanggal Lahir (dd-mm-yyyy) *
                      </Label>
                      <Input
                        id="tanggalLahir"
                        value={formData.tanggalLahir}
                        readOnly
                        className="bg-gray-50 cursor-not-allowed"
                        placeholder="dd-mm-yyyy"
                      />
                    </div>

                    <div>
                      <Label htmlFor="alamatEmail">Alamat Email *</Label>
                      <Input
                        id="alamatEmail"
                        value={formData.alamatEmail}
                        readOnly
                        className="bg-gray-50 cursor-not-allowed"
                        type="email"
                      />
                    </div>

                  </div>
                </div>

              </CardContent>
            </Card>

            {/* Editable Information Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  Informasi yang Dapat Diperbarui
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  Anda dapat mengubah informasi berikut sesuai kebutuhan
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="tempatLahir">Tempat Lahir *</Label>
                      <Input
                        id="tempatLahir"
                        value={formData.tempatLahir}
                        onChange={(e) =>
                          handleInputChange("tempatLahir", e.target.value)
                        }
                        placeholder="Masukkan tempat lahir"
                        className="bg-white"
                      />
                    </div>

                    <div>
                      <Label htmlFor="provinsi">Provinsi *</Label>
                      <select
                        id="provinsi"
                        value={formData.provinsi}
                        onChange={(e) =>
                          handleInputChange("provinsi", e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="">Pilih Provinsi</option>
                        <option value="Jawa Tengah">Jawa Tengah</option>
                        <option value="Jawa Barat">Jawa Barat</option>
                        <option value="Jawa Timur">Jawa Timur</option>
                        <option value="DKI Jakarta">DKI Jakarta</option>
                        <option value="Yogyakarta">Yogyakarta</option>
                        <option value="Banten">Banten</option>
                        <option value="Bali">Bali</option>
                      </select>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="tingkatPendidikan">
                        Tingkat Pendidikan *
                      </Label>
                      <select
                        id="tingkatPendidikan"
                        value={formData.tingkatPendidikan}
                        onChange={(e) =>
                          handleInputChange("tingkatPendidikan", e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="">Pilih Tingkat Pendidikan</option>
                        <option value="SD">SD</option>
                        <option value="SMP">SMP</option>
                        <option value="SMA">SMA</option>
                        <option value="Diploma">Diploma</option>
                        <option value="Sarjana">Sarjana</option>
                        <option value="Magister">Magister</option>
                        <option value="Doktor">Doktor</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Alamat Rumah - Full Width */}
                <div className="mt-6">
                  <Label htmlFor="alamatRumah">Alamat Rumah *</Label>
                  <textarea
                    id="alamatRumah"
                    value={formData.alamatRumah}
                    onChange={(e) =>
                      handleInputChange("alamatRumah", e.target.value)
                    }
                    placeholder="Masukkan Alamat anda..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 h-24 resize-none"
                  />
                  <p className="text-sm text-gray-600 mt-1">
                    Masukkan Alamat rumah dan Alamat Google Map. Pastikan anda
                    berada di Rumah.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* GPS Location Section */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  Lokasi GPS
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Button
                    type="button"
                    onClick={getCurrentLocation}
                    disabled={isLoadingLocation}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3"
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    {isLoadingLocation
                      ? "Mengambil Lokasi..."
                      : "Klik disini untuk mengambil Lokasi Rumah (GPS)"}
                  </Button>
                  <p className="text-sm text-gray-600 mt-2">
                    Pastikan saat melakukan pengambilan koordinat lokasi rumah,
                    user sedang berada di rumah.
                  </p>
                </div>

                {location.latitude && location.longitude && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">
                      Koordinat Lokasi:
                    </h4>
                    <p className="text-sm text-gray-600">
                      Latitude: {location.latitude.toFixed(6)}
                    </p>
                    <p className="text-sm text-gray-600">
                      Longitude: {location.longitude.toFixed(6)}
                    </p>
                    <p className="text-sm text-gray-600">
                      Alamat: {location.address}
                    </p>
                  </div>
                )}

                {/* Google Maps Embed */}
                <div className="mt-4">
                  <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <MapPin className="w-12 h-12 mx-auto mb-2" />
                      <p>Google Maps akan ditampilkan di sini</p>
                      <p className="text-sm">
                        Koordinat:{" "}
                        {location.latitude && location.longitude
                          ? `${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`
                          : "Belum diambil"}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 text-lg"
              >
                <Save className="w-5 h-5 mr-2" />
                Simpan
              </Button>
            </div>

            {/* Floating Hint */}
            {/* <div className="fixed bottom-20 left-10 bg-orange-500 text-white px-4 py-2 rounded-lg shadow-lg opacity-90">
              <div className="flex items-center">
                <span className="text-sm">Klik untuk menyimpan profile</span>
                <div className="ml-2 w-0 h-0 border-l-4 border-l-orange-500 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
              </div>
            </div> */}
          </form>
        </div>
      </div>
    </>
  );
}
