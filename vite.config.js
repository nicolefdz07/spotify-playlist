import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";

// https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1", // Cambia localhost por IP loopback explícita
    port: 8890, // El puerto que quieres usar
  },
});
