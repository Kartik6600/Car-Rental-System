import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb', // example blue
        borderColor: '#e5e7eb',
      }
    }
  }
})
