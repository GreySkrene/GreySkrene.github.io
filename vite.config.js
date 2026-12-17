import { resolve } from 'node:path';
import { portfolio } from './portfolio-src/view.js';

export default {
  root: resolve(import.meta.dirname, 'portfolio-src'),
  base: './',
  publicDir: false,
  plugins: [{ name: 'static-portfolio', transformIndexHtml: html => html.replace('<!--portfolio-->', portfolio()) }],
  build: {
    outDir: resolve(import.meta.dirname, '.build/portfolio'),
    emptyOutDir: true,
    assetsDir: 'assets/forma',
    chunkSizeWarningLimit: 650,
  },
  server: { port: 4321, strictPort: true },
};
