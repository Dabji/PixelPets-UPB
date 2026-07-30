import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Subruta del repositorio en GitHub Pages: https://Dabji.github.io/PixelPets-UPB/
  base: '/PixelPets-UPB/',
  plugins: [react(), tailwindcss()],
})
