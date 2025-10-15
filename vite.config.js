import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'   // ← 追加

export default defineConfig({
  plugins: [react(), tailwind()],          // ← 追加
})
