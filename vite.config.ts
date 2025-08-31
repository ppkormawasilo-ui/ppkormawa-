import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
      "@/components": resolve(__dirname, "./components"),
      "@/contexts": resolve(__dirname, "./contexts"),
      "@/hooks": resolve(__dirname, "./hooks"),
      "@/styles": resolve(__dirname, "./styles"),
      "@/utils": resolve(__dirname, "./utils"),
    },
  },
  build: {
    // Optimize build
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['lucide-react'],
        },
      },
    },
    // Enable source maps for production debugging
    sourcemap: true,
    // Optimize assets
    assetsInlineLimit: 4096,
  },
  // Enable gzip compression
  server: {
    compress: true,
  },
  // Optimize deps
  optimizeDeps: {
    include: ['react', 'react-dom', 'lucide-react'],
  },
})