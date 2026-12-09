import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import crypto from "crypto";
import fs from "fs";
import path from "path";

// Default to "/" for user/organization GitHub Pages (root) and 5173 for dev.
// Override at build time with BASE_PATH and PORT env vars if needed.
const port = Number(process.env.PORT ?? 5173);
const basePath = process.env.BASE_PATH ?? "/";

const cvPdfPath = path.resolve(import.meta.dirname, "public/cv.pdf");
const cvHash = fs.existsSync(cvPdfPath)
  ? crypto.createHash("sha256").update(fs.readFileSync(cvPdfPath)).digest("hex").slice(0, 10)
  : "dev";

export default defineConfig({
  base: basePath,
  define: {
    __CV_HASH__: JSON.stringify(cvHash),
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
  },
  server: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate",
      Pragma: "no-cache",
    },
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
