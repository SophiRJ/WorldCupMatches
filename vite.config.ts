import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base debe coincidir con el nombre del repositorio en GitHub Pages,
// para que las rutas de assets se resuelvan bajo /WorldCupMatches/.
// Usamos el "mode" de Vite (no process.env) para no depender de @types/node.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === "production" ? "/WorldCupMatches/" : "/",
}));
