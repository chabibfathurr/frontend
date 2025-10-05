import React, { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Plus,
  Edit,
  Trash2,
  Info,
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
  ChevronRight as ChevronRightIcon,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Meta from "@/components/Meta";

// Mock data based on the capture
const mockData = [
  {
    id: 1,
    jenisPembiayaan: "MANDIRI",
    jenisKeterampilan: "Budi Daya Padi Sawah | Level 3",
    rumpunKeterampilan: "Agribisnis dan Agroteknologi",
    lsk: "LSK TEST UJK",
    usulanPelaksanaan: "TUK CAHAYA UJK TEST AGUSTUS, Minggu ke - 2",
    kelengkapan: "Belum Upload Bukti Pembayaran",
    status: "Menunggu Verifikasi",
  },
  {
    id: 2,
    jenisPembiayaan: "LAINNYA",
    jenisKeterampilan: "Budi Daya Padi Sawah | Level 3",
    rumpunKeterampilan: "Agribisnis dan Agroteknologi",
    lsk: "LSK TEST UJK",
    usulanPelaksanaan: "TUK CAHAYA UJK TEST AGUSTUS, Minggu ke - 2",
    kelengkapan: "Belum Upload Bukti Pembayaran",
    status: "Menunggu Verifikasi",
  },
];

export default function DaftarUjiKompetensiPage() {
  const [data, setData] = useState(mockData);
  const [searchTerm, setSearchTerm] = useState("");

  // Simplified - show all data for now
  const currentData = data;

  const handleDelete = (id: number) => {
    setData(data.filter((item) => item.id !== id));
  };

  return (
    <>
      <Meta />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
              <li className="text-gray-900 font-medium">Data Uji Kompetensi</li>
            </ol>
          </nav>

          {/* Header */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex items-center justify-between mb-0">
              <div className="flex items-center justify-center justify-content-center">
                <h1 className="text-2xl font-bold text-gray-900">
                  Data Uji Kompetensi
                </h1>
              </div>

              <Link to="/sikompeten-daftar-uji-kompetensi-pkk">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Klik untuk mendaftar Uji Kompetensi
                </Button>
              </Link>
            </div>

            {/* Table Controls - Simplified */}
            {/* <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-700">Total entries: {currentData.length}</span>
              </div>
            </div> */}
          </div>

          {/* Table */}
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-purple-800 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">
                      <div className="flex items-center gap-1">
                        NO
                        <div className="flex flex-col">
                          <ChevronUp className="w-3 h-3" />
                          <ChevronDown className="w-3 h-3" />
                        </div>
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium">
                      <div className="flex items-center gap-1">
                        JENIS PEMBIAYAAN
                        <div className="flex flex-col">
                          <ChevronUp className="w-3 h-3" />
                          <ChevronDown className="w-3 h-3" />
                        </div>
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium">
                      <div className="flex items-center gap-1">
                        JENIS KETERAMPILAN
                        <div className="flex flex-col">
                          <ChevronUp className="w-3 h-3" />
                          <ChevronDown className="w-3 h-3" />
                        </div>
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium">
                      <div className="flex items-center gap-1">
                        LSK
                        <div className="flex flex-col">
                          <ChevronUp className="w-3 h-3" />
                          <ChevronDown className="w-3 h-3" />
                        </div>
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium">
                      <div className="flex items-center gap-1">
                        USULAN PELAKSANAAN
                        <div className="flex flex-col">
                          <ChevronUp className="w-3 h-3" />
                          <ChevronDown className="w-3 h-3" />
                        </div>
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium">
                      <div className="flex items-center gap-1">
                        KELENGKAPAN
                        <div className="flex flex-col">
                          <ChevronUp className="w-3 h-3" />
                          <ChevronDown className="w-3 h-3" />
                        </div>
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium">
                      <div className="flex items-center gap-1">
                        STATUS
                        <div className="flex flex-col">
                          <ChevronUp className="w-3 h-3" />
                          <ChevronDown className="w-3 h-3" />
                        </div>
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium">
                      <div className="flex items-center gap-1">
                        PILIHAN
                        <div className="flex flex-col">
                          <ChevronUp className="w-3 h-3" />
                          <ChevronDown className="w-3 h-3" />
                        </div>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {currentData.length === 0 ? (
                    <tr>
                      <td
                        colSpan={8}
                        className="px-4 py-8 text-center text-gray-500"
                      >
                        No data available
                      </td>
                    </tr>
                  ) : (
                    currentData.map((item, index) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {index + 1}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {item.jenisPembiayaan}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <div>
                            <div className="text-gray-900">
                              {item.jenisKeterampilan}
                            </div>
                            <div className="text-green-600 text-xs">
                              {item.rumpunKeterampilan}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {item.lsk}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <div className="text-green-600">
                            {item.usulanPelaksanaan}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Button
                            variant="outline"
                            size="sm"
                            className="bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100"
                          >
                            <Info className="w-3 h-3 mr-1" />
                            {item.kelengkapan}
                          </Button>
                        </td>
                        <td className="px-4 py-3">
                          <Button
                            variant="outline"
                            size="sm"
                            className="bg-yellow-50 border-yellow-200 text-yellow-700 hover:bg-yellow-100"
                          >
                            <Info className="w-3 h-3 mr-1" />
                            {item.status}
                          </Button>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-col gap-1">
                            <Button
                              variant="outline"
                              size="sm"
                              className="bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100"
                            >
                              <Edit className="w-3 h-3 mr-1" />
                              Ubah
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="bg-red-50 border-red-200 text-red-700 hover:bg-red-100"
                              onClick={() => handleDelete(item.id)}
                            >
                              <Trash2 className="w-3 h-3 mr-1" />
                              Hapus
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination - Simplified */}
            <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200">
              <div>
                <p className="text-sm text-gray-700">
                  Showing <span className="font-medium">1</span> to{" "}
                  <span className="font-medium">{currentData.length}</span> of{" "}
                  <span className="font-medium">{currentData.length}</span>{" "}
                  entries
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Import missing icons
const ChevronUp = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 15l7-7 7 7"
    />
  </svg>
);

const ChevronDown = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 9l-7 7-7-7"
    />
  </svg>
);
