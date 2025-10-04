import PendaftaranPkkPage from "@/pages/PendaftaranPkk";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/pendaftaran-pkk")({
  component: () => <PendaftaranPkkPage />,
});
