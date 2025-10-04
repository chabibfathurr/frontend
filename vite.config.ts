import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on current `mode` (development, production, etc.)
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [
      tanstackRouter({
        target: "react",
        autoCodeSplitting: true,
      }),
      react(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    optimizeDeps: {
      exclude: ["lucide-react"],
    },
    server: {
      port: 2727,
      proxy: {
        // when frontend calls /api/xxx → forward to backend server
        "/api": {
          target: env.VITE_API_BASE_URL || "https://sikompeten.kemendikdasmen.go.id", // backend API base
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ""), // remove /api prefix
          configure: (proxy, _options) => {
            proxy.on("proxyReq", (proxyReq, req) => {
              // Check if request is to /auth/public-access
              if (req.url?.startsWith("/auth/public-access")) {
                proxyReq.setHeader(
                  "client-id",
                  env.VITE_APP_CLIENT_ID || "default-client-id"
                );
              }
              // Check if request is to /auth/refresh-token
              else if (req.url?.startsWith("/auth/refresh-token")) {
                // The Refresh header should be set by the client-side code
                // This ensures the header is properly forwarded to the backend
                console.log(
                  "Proxy: Forwarding refresh-token request to backend"
                );
                console.log("Proxy: Request headers:", req.headers);
                console.log(
                  "Proxy: Authorization header:",
                  req.headers.authorization
                );
              }
            });
          },
        },
      },
    },
  };
});
