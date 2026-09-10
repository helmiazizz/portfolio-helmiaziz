import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://helmiaziz.vercel.app',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
