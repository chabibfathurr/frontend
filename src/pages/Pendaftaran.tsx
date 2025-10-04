import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Link } from "@tanstack/react-router";
import { ChevronRight, HomeIcon } from "lucide-react";

const PendaftaranSchema = z.object({
  kewarganegaraan: z.string().min(1, "Pilih kewarganegaraan"),
  nik: z
    .string()
    .min(16, "NIK harus 16 digit")
    .max(16, "NIK harus 16 digit")
    .regex(/^\d+$/, "NIK harus berupa angka"),
  nama: z.string().min(3, "Masukkan nama lengkap"),
  tanggalLahir: z
    .string()
    .regex(/^\d{2}-\d{2}-\d{4}$/, "Format tanggal dd-mm-yyyy"),
  jenisKelamin: z.string().min(1, "Pilih jenis kelamin"),
  hp: z.string().min(9, "Masukkan nomor HP yang valid"),
  email: z.string().email("Email tidak valid"),
});

type PendaftaranForm = z.infer<typeof PendaftaranSchema>;

export default function Pendaftaran() {
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(
    "kewarganegaraan" as "kewarganegaraan" | "nik" | "data-lengkap"
  );
  const [lblSubmitButton, setLabelSubmitButton] = useState(
    "lanjut" as "lanjut" | "daftar"
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    trigger,
    setError,
  } = useForm<PendaftaranForm>({
    resolver: zodResolver(PendaftaranSchema),
    defaultValues: {
      kewarganegaraan: "",
      nik: "",
      nama: "",
      tanggalLahir: "",
      jenisKelamin: "",
      hp: "",
      email: "",
    },
  });

  const onSubmit = async (data: PendaftaranForm) => {
    // TODO: replace with real API call
    console.log("submit pendaftaran", data);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      reset();
    }, 2000);
  };

  const [checkingNik, setCheckingNik] = useState(false);
  const [verifiedNik, setVerifiedNik] = useState(false);

  const kewarganegaraan = watch("kewarganegaraan");

  useEffect(() => {
    // reset NIK verification when citizenship changes
    setVerifiedNik(false);
  }, [kewarganegaraan]);

  const handleCheckNik = async () => {
    // validate the fields required for NIK check first
    const ok = await trigger(["nik", "nama", "tanggalLahir", "jenisKelamin"]);
    if (!ok) return;
    setCheckingNik(true);
    // simulate server verification of NIK
    setTimeout(() => {
      setCheckingNik(false);
      // For now we accept any NIK that passes client validation as verified
      setVerifiedNik(true);
    }, 900);
  };

  return (
    <div>
      <div className="w-full bg-center bg-no-repeat bg-cover mb-0">
        <div className="backdrop-blur-sm bg-white/0">
          <div className="mx-auto px-6 py-20 text-center">
            <h1 className="text-xl md:text-3xl lg:text-5xl font-extrabold text-primary drop-shadow-md">
              FORM PENDAFTARAN PESERTA
              <br />
              UJI KOMPETENSI
            </h1>
          </div>
        </div>
      </div>

      <div className="">
        <div className="mt-6 px-36 flex justify-start">
          <div className="bg-gray-50 px-4 py-2 inline-flex items-center gap-3">
            <Link
              to="/"
              className="text-sm font-semibold text-gray-700 hover:underline"
            >
              <span className="text-primary font-bold underline">BERANDA</span>
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-400">
              PENDAFTARAN
            </span>
          </div>
        </div>
      </div>

      <div className="container mx-auto py-8 px-36">
        <div className="bg-white rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold text-center mb-6">
            Isi Identitas Anda
          </h2>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
              {/* Kewarganegaraan */}
              <div>
                <label className="block font-semibold mb-2">
                  Kewarganegaraan <span className="text-red-500">*</span>
                </label>
                <select
                  {...register("kewarganegaraan")}
                  className="w-full border rounded px-4 py-3"
                >
                  <option value="">Pilih Kewarganegaraan</option>
                  <option>Warga Negara Indonesia (WNI)</option>
                  <option>Warga Negara Asing (WNA)</option>
                </select>
                {errors.kewarganegaraan && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.kewarganegaraan.message}
                  </p>
                )}
              </div>

              {/* For WNI: show NIK/name/dob/sex and a Check NIK button */}
              {kewarganegaraan === "Warga Negara Indonesia (WNI)" && (
                <>
                  <div>
                    <label className="block font-semibold mb-2">
                      Nomor Induk Kependudukan{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      {...register("nik")}
                      placeholder="Nomor Induk Kependudukan"
                      className="w-full bg-gray-100 rounded px-4 py-3"
                    />
                    {errors.nik && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.nik.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">
                      Nama Lengkap (sesuai KTP){" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      {...register("nama")}
                      placeholder="Nama Lengkap"
                      className="w-full bg-gray-100 rounded px-4 py-3"
                    />
                    {errors.nama && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.nama.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">
                      Jenis Kelamin <span className="text-red-500">*</span>
                    </label>
                    <select
                      {...register("jenisKelamin")}
                      className="w-full border rounded px-4 py-3 bg-gray-100"
                    >
                      <option value="">Pilih Jenis Kelamin</option>
                      <option value="L">Laki-laki</option>
                      <option value="P">Perempuan</option>
                    </select>
                    {errors.jenisKelamin && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.jenisKelamin.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">
                      Tanggal Lahir (dd-mm-yyyy){" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      {...register("tanggalLahir")}
                      placeholder="dd-mm-yyyy"
                      className="w-full bg-gray-100 rounded px-4 py-3"
                    />
                    {errors.tanggalLahir && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.tanggalLahir.message}
                      </p>
                    )}
                  </div>

                  <div className="col-span-2">
                    <button
                      type="button"
                      onClick={handleCheckNik}
                      disabled={checkingNik || verifiedNik}
                      className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:brightness-90 transition-all"
                    >
                      {checkingNik
                        ? "Mengecek NIK..."
                        : verifiedNik
                          ? "NIK Terverifikasi ✓"
                          : "Periksa NIK"}
                    </button>
                    {!verifiedNik && (
                      <p className="text-sm text-gray-500 mt-2">
                        Klik "Periksa NIK" untuk memverifikasi data KTP Anda
                        sebelum melanjutkan.
                      </p>
                    )}
                  </div>
                </>
              )}

              {/* If WNA show name directly (or other fields), and both WNA and verified WNI show HP/Email */}
              {kewarganegaraan === "Warga Negara Asing (WNA)" && (
                <>
                  <div>
                    <label className="block font-semibold mb-2">
                      Nama Lengkap <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      {...register("nama")}
                      placeholder="Nama Lengkap"
                      className="w-full bg-gray-100 rounded px-4 py-3"
                    />
                    {errors.nama && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.nama.message}
                      </p>
                    )}
                  </div>
                </>
              )}

              {(kewarganegaraan === "Warga Negara Asing (WNA)" ||
                verifiedNik) && (
                <>
                  <div>
                    <label className="block font-semibold mb-2">
                      Alamat Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      {...register("email")}
                      placeholder="Email"
                      className="w-full bg-gray-100 rounded px-4 py-3"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">
                      Nomor HP (Whatsapp){" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      {...register("hp")}
                      placeholder="Nomor HP"
                      className="w-full bg-gray-100 rounded px-4 py-3"
                    />
                    {errors.hp && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.hp.message}
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center justify-between mt-8 gap-4">
              <button
                type="button"
                onClick={() => window.history.back()}
                className="bg-red-500 text-white px-6 py-3 rounded shadow"
              >
                ← Kembali
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 capitalize bg-primary text-primary-foreground font-semibold px-6 py-3 rounded shadow hover:brightness-90 transition-all"
              >
                {isSubmitting
                  ? "Mengirim..."
                  : submitted
                    ? "Terkirim ✓"
                    : `${lblSubmitButton} ${step === "data-lengkap" ? "✓" : "←"}`}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
