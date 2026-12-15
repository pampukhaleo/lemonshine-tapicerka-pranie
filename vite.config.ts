import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

export default defineConfig(({ mode }) => ({
  base: "/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react({ jsxImportSource: "@/lib/jsx" }), // teksty stałych stron z panelu /adminpage
    mode === 'development' && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react-helmet-async"],
  },
  ssr: {
    external: ["react-helmet-async", "react", "react-dom"],
  },
  ssgOptions: {
    dirStyle: "nested",
  },
}));
