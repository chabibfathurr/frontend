import LoginPage from "@/pages/Login";
import { createFileRoute } from "@tanstack/react-router";
import { PublicRoute } from "@/components/PublicRoute";

export const Route = createFileRoute("/login")({
  component: () => (
    <PublicRoute>
      <LoginPage />
    </PublicRoute>
  ),
});
