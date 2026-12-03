import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // './' lets the built site work in a sub-folder such as GitHub Pages
  base: './',
  plugins: [react()],
})
