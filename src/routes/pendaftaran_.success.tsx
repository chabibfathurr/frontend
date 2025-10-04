import RegistrationSuccessPage from "@/pages/RegistrationSuccess";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/pendaftaran_/success")({
  component: () => <RegistrationSuccessPage />,
});