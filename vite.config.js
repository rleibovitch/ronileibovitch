import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));

const knownPages = new Set([
  '/',
  '/index.html',
  '/404',
  '/404/',
  '/404.html',
  '/golda',
  '/golda/',
  '/golda/index.html',
  '/golda/privacy',
  '/golda/privacy/',
  '/golda/privacy/index.html',
]);

function isAssetOrInternal(pathname) {
  return (
    pathname.startsWith('/@') ||
    pathname.startsWith('/node_modules') ||
    pathname.startsWith('/__') ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  );
}

function applyCleanPaths(req) {
  const [pathname, search = ''] = (req.url ?? '').split('?');
  const query = search ? `?${search}` : '';

  if (pathname === '/golda/privacy' || pathname === '/golda/privacy/') {
    req.url = `/golda/privacy/index.html${query}`;
  } else if (pathname === '/golda' || pathname === '/golda/') {
    req.url = `/golda/index.html${query}`;
  } else if (pathname === '/404' || pathname === '/404/') {
    req.url = `/404.html${query}`;
  } else if (!isAssetOrInternal(pathname) && !knownPages.has(pathname)) {
    req.url = `/404.html${query}`;
  }
}

export default defineConfig({
  root,
  appType: 'mpa',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        golda: resolve(root, 'golda/index.html'),
        goldaPrivacy: resolve(root, 'golda/privacy/index.html'),
        notFound: resolve(root, '404.html'),
      },
    },
  },
  plugins: [
    {
      name: 'clean-paths',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          applyCleanPaths(req);
          next();
        });
      },
      configurePreviewServer(server) {
        server.middlewares.use((req, _res, next) => {
          applyCleanPaths(req);
          next();
        });
      },
    },
  ],
});
