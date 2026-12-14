import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/AciMilano/",
  resolve: {
    alias: {
      "@": new URL("./src", import.meta.url).pathname
    },
  },
})
