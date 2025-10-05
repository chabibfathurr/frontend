import { createFileRoute } from '@tanstack/react-router'
import SikompetenProfileUpdatePage from '@/pages/SikompetenProfileUpdate'
import { ProtectedRoute } from '@/components/ProtectedRoute'

export const Route = createFileRoute('/sikompeten-profile-update')({
  component: () => (
    <ProtectedRoute>
      <SikompetenProfileUpdatePage />
    </ProtectedRoute>
  ),
})