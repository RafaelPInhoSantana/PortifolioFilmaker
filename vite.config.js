import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' faz o site funcionar na Vercel, Netlify ou GitHub Pages.
export default defineConfig({ base: './', plugins: [react()] })
