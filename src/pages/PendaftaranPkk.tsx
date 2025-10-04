import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const PkkSchema = z.object({
  jenisPembiayaan: z.string().min(1, "Pilih jenis pembiayaan"),
  rumpun: z.string().min(1, "Pilih rumpun keterampilan"),
  jenisKeterampilan: z.string().min(1, "Pilih jenis keterampilan"),
  level: z.string().min(1, "Pilih level"),
  lsk: z.string().optional(),
  tempatBelajar: z.string().min(1, "Pilih jenis tempat belajar"),
  provinsi: z.string().min(1, "Pilih provinsi"),
  kabupaten: z.string().min(1, "Pilih kabupaten"),
  tempatUji: z.string().min(1, "Pilih tempat uji"),
  usulanBulan: z.string().min(1, "Pilih bulan"),
  usulanMinggu: z.string().min(1, "Pilih minggu"),
});

type PkkForm = z.infer<typeof PkkSchema>;

export default function PendaftaranPkk() {
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<PkkForm>({
    resolver: zodResolver(PkkSchema),
  });

  const onSubmit = async (data: PkkForm) => {
    console.log("pendaftaran pkk", data);
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); reset(); }, 2000);
  };

  return (
    <div className="container mx-auto py-8">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-center mb-4">Pendaftaran PKK</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* <div>
              <label className="block font-semibold mb-1">Jenis Pembiayaan</label>
              <div className="grid grid-cols-2 gap-3">
                <label className="p-4 border rounded cursor-pointer">
                  <input type="radio" {...register("jenisPembiayaan")} value="mandiri" className="mr-2" /> Mandiri
                </label>
                <label className="p-4 border rounded cursor-pointer">
                  <input type="radio" {...register("jenisPembiayaan")} value="pkk" className="mr-2" /> PKK
                </label>
              </div>
              {errors.jenisPembiayaan && <p className="text-red-500 text-sm">{errors.jenisPembiayaan.message}</p>}
            </div> */}

            <div>
              <label className="block font-semibold mb-1">Rumpun Keterampilan</label>
              <select {...register("rumpun")} className="w-full rounded px-3 py-2 bg-gray-100">
                <option value="">Pilih</option>
                <option value="TIK">TIK</option>
                <option value="UKM">UKM</option>
              </select>
              {errors.rumpun && <p className="text-red-500 text-sm">{errors.rumpun.message}</p>}
            </div>

            <div>
              <label className="block font-semibold mb-1">Jenis Keterampilan</label>
              <select {...register("jenisKeterampilan")} className="w-full rounded px-3 py-2 bg-gray-100">
                <option value="">Pilih</option>
                <option value="Desain Web">Desain Web</option>
              </select>
              {errors.jenisKeterampilan && <p className="text-red-500 text-sm">{errors.jenisKeterampilan.message}</p>}
            </div>

            <div>
              <label className="block font-semibold mb-1">Level KKNI</label>
              <select {...register("level")} className="w-full rounded px-3 py-2 bg-gray-100">
                <option value="">Pilih</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
              {errors.level && <p className="text-red-500 text-sm">{errors.level.message}</p>}
            </div>

            <div>
              <label className="block font-semibold mb-1">Sudah Pernah Belajar Keterampilan diatas Sebelumnya?</label>
              <div className="mt-1">
                <label className="inline-flex items-center"><input type="checkbox" className="mr-2" /> Ya, Pernah.</label>
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Jenis Tempat Belajar</label>
              <select {...register("tempatBelajar")} className="w-full rounded px-3 py-2 bg-gray-100">
                <option value="">Pilih</option>
                <option value="belajar mandiri">Belajar Mandiri</option>
              </select>
              {errors.tempatBelajar && <p className="text-red-500 text-sm">{errors.tempatBelajar.message}</p>}
            </div>

            <div className="md:col-span-2">
              <h3 className="font-semibold mt-4 mb-2">Tempat dan Usulan Jadwal Uji Kompetensi</h3>
              <div className="grid grid-cols-3 gap-3">
                <select {...register("provinsi")} className="rounded px-3 py-2 bg-gray-100">
                  <option value="">Prop. Pilih</option>
                  <option value="jabar">Prop. Jawa Barat</option>
                </select>
                <select {...register("kabupaten")} className="rounded px-3 py-2 bg-gray-100">
                  <option value="">Kabupaten</option>
                  <option value="bandung">Kab. Bandung</option>
                </select>
                <select {...register("tempatUji")} className="rounded px-3 py-2 bg-gray-100">
                  <option value="">Tempat Uji</option>
                  <option value="aryanti">ARIYANTI (Kab. Bandung)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Usulan Bulan</label>
              <select {...register("usulanBulan")} className="w-full rounded px-3 py-2 bg-gray-100">
                <option value="">Pilih Bulan</option>
                <option value="mei">Mei</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">Usulan Minggu</label>
              <select {...register("usulanMinggu")} className="w-full rounded px-3 py-2 bg-gray-100">
                <option value="">Pilih Minggu</option>
                <option value="1">1</option>
                <option value="2">2</option>
              </select>
            </div>

          </div>

          <div className="mt-6">
            <label className="block font-semibold mb-1">Upload Bukti Pembayaran</label>
            <input type="file" className="w-full" />
          </div>

          <div className="mt-6 text-right">
            <button type="submit" disabled={isSubmitting} className="bg-purple-600 text-white px-6 py-3 rounded">
              {submitted ? "Tersimpan ✓" : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
