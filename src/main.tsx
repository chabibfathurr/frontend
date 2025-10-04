import { RouterProvider, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen"; // auto-generated
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "antd/dist/reset.css";
import App from "./pages/Home";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "./context/AuthContext";

const router = createRouter({ routeTree });

console.log("🚀 Starting application...");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <HelmetProvider>
        <RouterProvider router={router} />
      </HelmetProvider>
    </AuthProvider>
  </StrictMode>
);
