import PendaftaranPage from "@/pages/Pendaftaran";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/pendaftaran")({
  component: () => <PendaftaranPage />,
});
