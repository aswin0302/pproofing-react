import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// The site is served from https://aswin0302.github.io/pproofing-react/ on GitHub Pages,
// so every asset URL must be prefixed with the repository name.
export default defineConfig({
  base: '/pproofing-react/',
  plugins: [react()],
})
