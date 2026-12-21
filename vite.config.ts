import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative paths work on any host subpath, e.g. GitHub Pages.
  base: './',
  plugins: [react()],
})
