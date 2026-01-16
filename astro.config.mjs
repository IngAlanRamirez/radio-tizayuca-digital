// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Actualiza esta URL con tu dominio de Vercel después del despliegue
  // Ejemplo: site: 'https://radio-tizayuca-digital.vercel.app'
  site: 'https://radiotizayuca.com', // URL del sitio para SEO
  compressHTML: true, // Habilitar compresión HTML
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: true, // Minificar CSS
    },
  },
});