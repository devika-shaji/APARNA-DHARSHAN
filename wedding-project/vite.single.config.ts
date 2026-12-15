import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
export default defineConfig({ base: './', build: { outDir: 'dist-single' }, plugins: [react(), tailwindcss(), viteSingleFile()] })
