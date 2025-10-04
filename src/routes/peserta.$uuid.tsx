import ParticipantActivationPage from "@/pages/ParticipantActivation";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/peserta/$uuid")({
  component: () => <ParticipantActivationPage />,
});