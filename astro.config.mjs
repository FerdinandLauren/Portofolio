// @ts-check
import { defineConfig } from 'astro/config';

// Deploy target: Vercel. BASE_PATH remains available for local or alternate hosting.
export default defineConfig({
  site: 'https://ferdinandlauren.vercel.app',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  build: { inlineStylesheets: 'auto' },
});
