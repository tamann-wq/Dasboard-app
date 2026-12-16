import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
   base: "/Dasboard-app/",
  plugins: [react(), tailwindcss()],
  server:{
    host:true,
    port:Number(process.env.VITE_PORT) || 5173
  }
})
