import { createFileRoute } from '@tanstack/react-router'
import SikompetenPage from '@/pages/Sikompeten'

export const Route = createFileRoute('/sikompeten')({
  component: SikompetenPage,
})