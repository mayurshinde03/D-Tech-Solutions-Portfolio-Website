import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
    allowedHosts: ["d-tech-solutions-portfolio-website.onrender.com"],
    hmr: {
      overlay: false,
    },
    proxy: {
      // Browser calls /api/resend/emails → proxy forwards to https://api.resend.com/emails
      // Authorization header is injected by the proxy, never exposed to browser
      "/api/resend": {
        target: "https://api.resend.com",
        changeOrigin: true,
        rewrite: (p: string) => p.replace(/^\/api\/resend/, ""),
        configure: (proxy) => {
          proxy.on("proxyReq", (proxyReq) => {
            proxyReq.setHeader(
              "Authorization",
              `Bearer re_U5jCpxcA_3qcYsXvNFdsejYUk55uSQJbk`
            );
          });
        },
      },
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));

