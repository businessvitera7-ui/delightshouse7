import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative asset paths make this build work both on GitHub Pages
// project sites (username.github.io/repository/) and on Vercel.
export default defineConfig({
  plugins: [react()],
  base: './'
});
