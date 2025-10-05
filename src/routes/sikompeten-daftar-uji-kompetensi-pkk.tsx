import { createFileRoute } from '@tanstack/react-router'
import DaftarUjiKompetensiPkkPage from '@/pages/DaftarUjiKompetensiPkk'
import { ProtectedRoute } from '@/components/ProtectedRoute'

export const Route = createFileRoute('/sikompeten-daftar-uji-kompetensi-pkk')({
  component: () => (
    <ProtectedRoute>
      <DaftarUjiKompetensiPkkPage />
    </ProtectedRoute>
  ),
})