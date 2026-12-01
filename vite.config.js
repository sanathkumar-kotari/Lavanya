import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const ngrokHosts = [
  'endothelioid-nonvitally-harrison.ngrok-free.dev',
  '.ngrok-free.dev',
]

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: ngrokHosts,
  },
  preview: {
    allowedHosts: ngrokHosts,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          motion: ['framer-motion', 'lenis'],
        },
      },
    },
  },
})
