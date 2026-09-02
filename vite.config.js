import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  root,
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        golda: resolve(root, 'golda/index.html'),
        goldaPrivacy: resolve(root, 'golda/privacy/index.html'),
      },
    },
  },
  plugins: [
    {
      name: 'golda-privacy-path',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          const path = req.url?.split('?')[0];
          if (path === '/golda/privacy') {
            req.url = '/golda/privacy/index.html';
          }
          next();
        });
      },
    },
  ],
});
