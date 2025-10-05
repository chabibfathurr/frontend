import React, { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Save,
  Upload,
  Check,
  ChevronRight as ChevronRightIcon,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Meta from "@/components/Meta";

export default function DaftarUjiKompetensiPkkPage() {
  const [selectedPaymentType, setSelectedPaymentType] = useState("pkk");
  const [formData, setFormData] = useState({
    rumpunKeterampilan: "TIK",
    jenisKeterampilan: "Desain Web",
    levelKKNI: "4",
    lsk: "LSK-TIK (LEMBAGA SERTIFIKASI KOMPETENSI TIK)",
    pernahBelajar: true,
    jenisTempatBelajar: "Belajar Mandiri",
    provinsi: "Prop. Jawa Barat",
    kabupaten: "Kab. Bandung",
    tempatUji: "ARIYANTI(Kab. Bandung)",
    alamat: "Jl. Pasir Kalili No. 127-131 Bnadung, Jawa Barat - 40173, Kab. Bandung, Prop. Jawa Barat",
    usulanBulan: "Mei",
    usulanMinggu: "2",
    bank: "BANK MANDIRI",
    rekeningAtasNama: "LEMBAGA SERTIFIKASI KOMPETENSI TIK",
    nomorRekening: "155-00-0114035-2",
    biayaUjiKompetensi: "Rp. 500.000",
    uploadFile: null as File | null,
  });

  const paymentTypes = [
    {
      id: "mandiri",
      title: "Mandiri",
      description: "Pembiayaan yang dibayar sendiri oleh Peserta Didik yang mengikuti pelatihan",
      icon: "☁️",
    },
    {
      id: "pkk",
      title: "PKK (Program Kecakapan Kerja)",
      description: "Pembiayaan dari bantuan pemerintah Program Kecakapan Kerja.",
      icon: "☁️",
    },
    {
      id: "instansi",
      title: "Instansi Lain",
      description: "Pembiayaan dari lembaga lain diluar dari Direktorat Kursus dan Pelatihan.",
      icon: "☁️",
    },
    {
      id: "bantuan",
      title: "Bantuan Pemerintah",
      description: "Pengajuan permbiayaan kepada direktorat kursus dan pelatihan melalui bantuan pemerintah.",
      icon: "☁️",
    },
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        uploadFile: file
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission here
  };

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
              <li>
                <Link 
                  to="/sikompeten-daftar-uji-kompetensi"
                  className="hover:text-purple-600 transition-colors"
                >
                  Data Uji Kompetensi
                </Link>
              </li>
              <li>
                <ChevronRightIcon className="w-4 h-4" />
              </li>
              <li className="text-gray-900 font-medium">
                Daftar Uji Kompetensi
              </li>
            </ol>
          </nav>

          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Daftar Uji Kompetensi</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Payment Type Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Pilih Jenis Pembiayaan Dibawah Ini</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {paymentTypes.map((type) => (
                    <div
                      key={type.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedPaymentType === type.id
                          ? "border-purple-500 bg-purple-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedPaymentType(type.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{type.icon}</div>
                        <div>
                          <h3 className="font-medium text-gray-900">{type.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{type.description}</p>
                        </div>
                        {selectedPaymentType === type.id && (
                          <Check className="w-5 h-5 text-purple-600 ml-auto" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Skill Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Pilih Keterampilan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="rumpunKeterampilan">Rumpun Keterampilan*</Label>
                    <Input
                      id="rumpunKeterampilan"
                      value={formData.rumpunKeterampilan}
                      onChange={(e) => handleInputChange("rumpunKeterampilan", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="jenisKeterampilan">Jenis Keterampilan*</Label>
                    <Input
                      id="jenisKeterampilan"
                      value={formData.jenisKeterampilan}
                      onChange={(e) => handleInputChange("jenisKeterampilan", e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="levelKKNI">Level KKNI*</Label>
                    <Input
                      id="levelKKNI"
                      value={formData.levelKKNI}
                      onChange={(e) => handleInputChange("levelKKNI", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="lsk">LSK</Label>
                    <Input
                      id="lsk"
                      value={formData.lsk}
                      readOnly
                      className="bg-gray-50"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="pernahBelajar"
                    checked={formData.pernahBelajar}
                    onChange={(e) => handleInputChange("pernahBelajar", e.target.checked)}
                    className="rounded"
                  />
                  <Label htmlFor="pernahBelajar">Ya, Pernah.</Label>
                </div>

                <div>
                  <Label htmlFor="jenisTempatBelajar">Jenis Tempat Belajar*</Label>
                  <Input
                    id="jenisTempatBelajar"
                    value={formData.jenisTempatBelajar}
                    onChange={(e) => handleInputChange("jenisTempatBelajar", e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Location and Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Tempat dan Usulan Jadwal Uji Kompetensi</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="provinsi">Provinsi Tempat Uji Kompetensi</Label>
                    <Input
                      id="provinsi"
                      value={formData.provinsi}
                      onChange={(e) => handleInputChange("provinsi", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="kabupaten">Kabupaten Tempat Uji Kompetensi</Label>
                    <Input
                      id="kabupaten"
                      value={formData.kabupaten}
                      onChange={(e) => handleInputChange("kabupaten", e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="tempatUji">Tempat Uji Kompetensi*</Label>
                  <Input
                    id="tempatUji"
                    value={formData.tempatUji}
                    onChange={(e) => handleInputChange("tempatUji", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="alamat">Alamat</Label>
                  <Input
                    id="alamat"
                    value={formData.alamat}
                    readOnly
                    className="bg-blue-50"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="usulanBulan">Usulan Bulan*</Label>
                    <Input
                      id="usulanBulan"
                      value={formData.usulanBulan}
                      onChange={(e) => handleInputChange("usulanBulan", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="usulanMinggu">Usulan Minggu*</Label>
                    <Input
                      id="usulanMinggu"
                      value={formData.usulanMinggu}
                      onChange={(e) => handleInputChange("usulanMinggu", e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Proof Upload */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Upload Bukti Pembayaran Uji Kompetensi</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="bank">Bank</Label>
                    <Input
                      id="bank"
                      value={formData.bank}
                      readOnly
                      className="bg-gray-50"
                    />
                  </div>
                  <div>
                    <Label htmlFor="rekeningAtasNama">Rekening Atas Nama</Label>
                    <Input
                      id="rekeningAtasNama"
                      value={formData.rekeningAtasNama}
                      readOnly
                      className="bg-gray-50"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="nomorRekening">Nomor Rekening</Label>
                  <Input
                    id="nomorRekening"
                    value={formData.nomorRekening}
                    readOnly
                    className="bg-gray-50"
                  />
                </div>

                <div>
                  <Label htmlFor="biayaUjiKompetensi">Biaya Uji Kompetensi</Label>
                  <Input
                    id="biayaUjiKompetensi"
                    value={formData.biayaUjiKompetensi}
                    readOnly
                    className="bg-gray-50"
                  />
                </div>

                <div>
                  <Label htmlFor="uploadFile">Upload Bukti Pembayaran*</Label>
                  <div className="mt-1">
                    <Input
                      id="uploadFile"
                      type="file"
                      onChange={handleFileUpload}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                    />
                    <p className="text-sm text-gray-500 mt-1">No file chosen</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2"
              >
                <Save className="w-4 h-4 mr-2" />
                Simpan
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
