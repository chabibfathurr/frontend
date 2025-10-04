import RegistrationSuccessPage from "@/pages/RegistrationSuccess";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/pendaftaran/success")({
  component: () => <RegistrationSuccessPage />,
});