import { createFileRoute } from '@tanstack/react-router'
import SikompetenPage from '@/pages/Sikompeten'
import { ProtectedRoute } from '@/components/ProtectedRoute'

export const Route = createFileRoute('/sikompeten')({
  component: () => (
    <ProtectedRoute>
      <SikompetenPage />
    </ProtectedRoute>
  ),
})