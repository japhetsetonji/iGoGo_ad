import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite powers the live browser preview (the embedded Remotion Player).
// `npm run dev`   -> dev server with HMR
// `npm run build` -> static bundle in /dist that you can host anywhere.
export default defineConfig({
  plugins: [react()],
  server: {
    open: true,
    port: 5173,
  },
});
