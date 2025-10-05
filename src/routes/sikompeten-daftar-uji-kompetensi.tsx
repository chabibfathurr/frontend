import { createFileRoute } from '@tanstack/react-router'
import DaftarUjiKompetensiPage from '@/pages/DaftarUjiKompetensi'
import { ProtectedRoute } from '@/components/ProtectedRoute'

export const Route = createFileRoute('/sikompeten-daftar-uji-kompetensi')({
  component: () => (
    <ProtectedRoute>
      <DaftarUjiKompetensiPage />
    </ProtectedRoute>
  ),
})