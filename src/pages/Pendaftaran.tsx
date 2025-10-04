import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Link } from "@tanstack/react-router";
import { ChevronRight, HomeIcon } from "lucide-react";
import api from "@/lib/api";
import { Modal, Button } from "antd";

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
    .regex(/^\d{2}-\d{2}-\d{4}$/, "Format tanggal dd-mm-yyyy")
    .refine(
      (val) => {
        // ensure month is between 1 and 12
        const parts = val.split("-");
        if (parts.length !== 3) return false;
        const month = Number(parts[1]);
        return !Number.isNaN(month) && month >= 1 && month <= 12;
      },
      { message: "Bulan harus antara 01 dan 12" }
    ),
  jenisKelamin: z.string().min(1, "Pilih jenis kelamin"),
  hp: z.string().min(9, "Masukkan nomor HP yang valid"),
  email: z.string().email("Email tidak valid"),
});

type PendaftaranForm = z.infer<typeof PendaftaranSchema>;

export default function Pendaftaran() {
  const [submitted, setSubmitted] = useState(false);
  // single step state: kewarganegaraan -> nik -> data-lengkap

  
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
  const [step, setStep] = useState<"kewarganegaraan" | "nik" | "data-lengkap">(
    "kewarganegaraan"
  );
  // modal state to display successful verification details
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState<Record<string, any> | string | null>(null);
  const [modalError, setModalError] = useState(false);
  

  const kewarganegaraan = watch("kewarganegaraan");

  useEffect(() => {
    // reset NIK verification and step when citizenship changes
    setVerifiedNik(false);
    setStep("kewarganegaraan");
  }, [kewarganegaraan]);

  const handleCheckNik = async () => {
    // validate the fields required for NIK check first
    const ok = await trigger(["nik", "nama", "tanggalLahir", "jenisKelamin"]);
    if (!ok) return;
    setCheckingNik(true);
    // Build payload from form values (use watch to get current values)
    try {
      const nikVal = watch("nik");
      const namaVal = watch("nama");
      const tglVal = watch("tanggalLahir");
      const jkVal = watch("jenisKelamin");

      const payload = {
        nik: nikVal,
        nama: namaVal,
        jenis_kelamin: jkVal === "L" ? "Laki-Laki" : jkVal === "P" ? "Perempuan" : "",
        tanggal_lahir: tglVal,
      };

      // use centralized api client (baseURL handled in src/lib/api.ts)
      const res = await api.post(`/disdukcapil/cek-nik`, payload, {
        headers: { "Content-Type": "application/json" },
      });

      // Response contract per spec: { status: '0000'|'0001', msg, data }
      const body = res?.data;
      if (body?.status === "0000") {
        // success — show modal with body.data details
        setVerifiedNik(true);
        setModalError(false);
        setModalData(body.data || "Data berhasil diverifikasi");
        setShowModal(true);
      } else {
        const msg = body?.msg || "NIK tidak terverifikasi";
        // show error in modal instead of inline form error
        setModalError(true);
        setModalData(msg);
        setShowModal(true);
      }
    } catch (err: any) {
      const msg = err?.response?.data?.msg || err?.message || "Terjadi kesalahan saat verifikasi NIK";
      setModalError(true);
      setModalData(String(msg));
      setShowModal(true);
    } finally {
      setCheckingNik(false);
    }
  };

  const closeModal = () => setShowModal(false);

  const formatDateInput = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 8); // ddmmyyyy
    const parts = [];
    if (digits.length > 0) parts.push(digits.slice(0, Math.min(2, digits.length)));
    if (digits.length > 2) parts.push(digits.slice(2, Math.min(4, digits.length)));
    if (digits.length > 4) parts.push(digits.slice(4, Math.min(8, digits.length)));
    // If month part is complete (2 digits), clamp it to 01..12
    if (parts[1] && parts[1].length >= 2) {
      const mNum = Number(parts[1]);
      if (!Number.isNaN(mNum)) {
        const clamped = Math.max(1, Math.min(12, mNum));
        parts[1] = String(clamped).padStart(2, "0");
      }
    }

    return parts.join("-");
  };

  const handleNext = async () => {
    if (step === "kewarganegaraan") {
      const ok = await trigger(["kewarganegaraan"]);
      if (!ok) return;
      if (kewarganegaraan === "Warga Negara Indonesia (WNI)") {
        setStep("nik");
      } else {
        setStep("data-lengkap");
      }
      return;
    }

    if (step === "nik") {
      // If already verified, just advance
      if (verifiedNik) {
        setStep("data-lengkap");
        return;
      }
      // otherwise trigger verification
      await handleCheckNik();
      return;
    }
  };

  const handleBack = () => {
    if (step === "kewarganegaraan") {
      window.history.back();
      return;
    }
    if (step === "nik") {
      setStep("kewarganegaraan");
      return;
    }
    if (step === "data-lengkap") {
      // go back to NIK step for WNI, otherwise to kewarganegaraan
      if (kewarganegaraan === "Warga Negara Indonesia (WNI)") {
        // require re-verification when user returns to the NIK step
        setVerifiedNik(false);
        setStep("nik");
      } else {
        setStep("kewarganegaraan");
      }
      return;
    }
  };

  return (
    <div>
      <div className="w-full bg-center bg-no-repeat bg-cover mb-0">
        <div className="backdrop-blur-sm bg-white/0">
          <div className="mx-auto px-6 py-20 text-center">
            <h1 className="text-xl md:text-3xl lg:text-4xl font-extrabold text-primary drop-shadow-md">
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
              {/* Kewarganegaraan (only show on initial step) */}
              {step === "kewarganegaraan" && (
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
              )}

              {/* For WNI: show NIK/name/dob/sex and a Check NIK button (only on nik step) */}
              {step === "nik" &&
                kewarganegaraan === "Warga Negara Indonesia (WNI)" && (
                  <div className="flex flex-col gap-4">
                    <div>
                      <label className="block font-semibold mb-2">
                        Nomor Induk Kependudukan{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        {...register("nik")}
                        placeholder="Nomor Induk Kependudukan"
                        inputMode="numeric"
                        maxLength={16}
                        onInput={(e) => {
                          const el = e.target as HTMLInputElement;
                          const cleaned = el.value.replace(/\D/g, "").slice(0, 16);
                          if (el.value !== cleaned) {
                            el.value = cleaned;
                            // re-dispatch input so react-hook-form picks up the change
                            const ev = new Event("input", { bubbles: true });
                            el.dispatchEvent(ev);
                          }
                        }}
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
                        Tanggal Lahir (dd-mm-yyyy){" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        {...register("tanggalLahir")}
                        placeholder="tanggal-bulan-tahun"
                        onChange={(e) => {
                          const formatted = formatDateInput(e.target.value);
                          (e.target as HTMLInputElement).value = formatted;
                          // manually trigger react-hook-form change
                          const ev = new Event("input", { bubbles: true });
                          e.target.dispatchEvent(ev);
                        }}
                        className="w-full bg-gray-100 rounded px-4 py-3"
                      />
                      {errors.tanggalLahir && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.tanggalLahir.message}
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
                        <option value="L">Laki-Laki</option>
                        <option value="P">Perempuan</option>
                      </select>
                      {errors.jenisKelamin && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.jenisKelamin.message}
                        </p>
                      )}
                    </div>

                    <div className="col-span-2">
                      {!verifiedNik && (
                        <p className="text-sm text-gray-500 mt-2">
                          Klik "Periksa NIK" untuk memverifikasi data KTP Anda
                          sebelum melanjutkan.
                        </p>
                      )}
                    </div>
                  </div>
                )}

              {/* If WNA show name directly (only on data-lengkap step) */}
              {step === "data-lengkap" &&
                kewarganegaraan === "Warga Negara Asing (WNA)" && (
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
              {step === "data-lengkap" &&
                (kewarganegaraan === "Warga Negara Asing (WNA)" ||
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
                onClick={() => handleBack()}
                className="bg-red-500 text-white px-6 py-3 rounded shadow"
              >
                ← Kembali
              </button>

              <button
                type="button"
                onClick={async () => {
                  // if we're on final step, submit form
                  if (step === "data-lengkap") {
                    // trigger full validation and submit
                    const ok = await trigger();
                    if (ok) handleSubmit(onSubmit)();
                    return;
                  }
                  // otherwise advance step
                  await handleNext();
                }}
                disabled={isSubmitting || checkingNik}
                className="flex-1 capitalize bg-primary text-primary-foreground font-semibold px-6 py-3 rounded shadow hover:brightness-90 transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  "Mengirim..."
                ) : submitted ? (
                  "Terkirim ✓"
                ) : step === "nik" ? (
                  checkingNik ? (
                    "Mengecek NIK..."
                  ) : (
                    "Periksa NIK"
                  )
                ) : step !== "data-lengkap" ? (
                  <>
                    Lanjut
                    <span className="inline-block transform rotate-180">←</span>
                  </>
                ) : (
                  "Daftar ✓"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      {/* Verification result modal (Ant Design) */}
      <Modal
        title={modalError ? "Verifikasi Gagal" : "Hasil Verifikasi NIK"}
        open={showModal}
        onCancel={closeModal}
        footer={[
          <Button
            key="ok"
            type={modalError ? "default" : "primary"}
            onClick={() => {
              setShowModal(false);
              if (!modalError) setStep("data-lengkap");
            }}
          >
            {modalError ? "Tutup" : "Lanjutkan"}
          </Button>,
        ]}
      >
        <div className="mb-4">
          {typeof modalData === "string" ? (
            <p className={`text-sm ${modalError ? "text-red-600" : "text-gray-600"}`}>{modalData}</p>
          ) : (
            <>
              <p className="text-sm text-gray-600 mb-4">{(modalData as any)?.message || "Berikut hasil perbandingan data:"}</p>
              <div className="grid grid-cols-1 gap-2 max-h-64 overflow-auto">
                {modalData &&
                  Object.entries(modalData as Record<string, any>).map(([key, val]) => (
                    <div key={key} className="flex justify-between border-b py-2">
                      <span className="text-sm text-gray-700 capitalize">{key.replace(/_/g, " ")}</span>
                      <span className="text-sm font-medium text-gray-900">{String(val ?? "-")}</span>
                    </div>
                  ))}
              </div>
            </>
          )}
        </div>
      </Modal>
    </div>
  );
}
