import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from "path"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // ↓路径别名，主要是这部分
    alias: {
      "@": resolve("./src")
    }
  }
})
