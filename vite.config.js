import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'copy-static-site-assets',
      apply: 'build',
      closeBundle(error) {
        if (error) return;
        const distDir = path.resolve(__dirname, 'dist');
        for (const folder of ['css', 'js', 'images']) {
          const src = path.resolve(__dirname, folder);
          const dest = path.resolve(distDir, folder);
          if (fs.existsSync(distDir) && fs.existsSync(src)) {
            fs.cpSync(src, dest, { recursive: true, force: true });
          }
        }
        const nojekyllSrc = path.resolve(__dirname, '.nojekyll');
        if (fs.existsSync(nojekyllSrc) && fs.existsSync(distDir)) {
          fs.copyFileSync(nojekyllSrc, path.resolve(distDir, '.nojekyll'));
        }
      },
    },
  ],
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
