import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr({
      svgrOptions: {
        icon: true,
        // Mantenemos esto limpio para evitar el error de "ReactComponent"
      },
    }),
  ],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080', // <--- Aquí apuntamos a tu Backend Java
        changeOrigin: true,
        secure: false,
      }
    }
  }
});