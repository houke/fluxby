import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { getLocalHttpsOptions } from '../../scripts/dev-cert.mjs';
import { offlinePrecache } from '../../scripts/offline-precache.mjs';
import { en } from './src/lib/i18n/en';
import { getPages } from './src/lib/pages';
import {
  renderLlmsTxt,
  renderPageHtml,
  renderRobots,
  renderSitemap,
} from './src/lib/site-files';

// Read root package.json for app version
const rootPackageJson = JSON.parse(
  readFileSync(resolve(__dirname, '../../package.json'), 'utf-8')
);
const appVersion = rootPackageJson.version;

// The website goes live before the desktop apps of a new version are built, so
// the deployment passes the version that is really published.
const downloadVersion =
  process.env.FLUXBY_DOWNLOAD_VERSION?.replace(/^v/, '') || appVersion;
if (!/^\d+\.\d+\.\d+$/.test(downloadVersion))
  throw new Error(`Invalid download version: ${downloadVersion}`);

const base = process.env.VITE_BASE_URL
  ? process.env.VITE_BASE_URL.endsWith('/')
    ? process.env.VITE_BASE_URL
    : `${process.env.VITE_BASE_URL}/`
  : '/';

// In dev mode, resolve workspace packages to their source files
// This allows hot-reload without needing to rebuild packages
const isDev = process.env.NODE_ENV !== 'production';
const packagesPath = resolve(__dirname, '../../packages');
const devHost = process.env.FLUXBY_DEV_HOST;
const devPort = Number(process.env.FLUXBY_DEV_PORT || 5177);
const webDevPort = Number(process.env.FLUXBY_WEB_DEV_PORT || 5178);
const useLocalHttps = process.env.FLUXBY_DEV_HTTPS === 'true';
const localHttpsOptions = useLocalHttps ? getLocalHttpsOptions() : undefined;
const appProtocol = useLocalHttps ? 'https' : 'http';
const appHost = devHost || 'localhost';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    {
      // Production allows only the hashed theme script. The dev server also
      // injects React Refresh's inline preamble, which the hash cannot cover.
      name: 'fluxby-dev-inline-script-csp',
      apply: 'serve',
      transformIndexHtml: (html: string) =>
        html.replace(/'sha256-[^']+'/, "'unsafe-inline'"),
    },
    {
      // GitHub Pages serves docs/accounts.html at /docs/accounts. Without these
      // files every page but the first answers 404, which search engines skip.
      name: 'fluxby-site-files',
      apply: 'build',
      enforce: 'post',
      generateBundle(_options, bundle) {
        const index = bundle['index.html'];
        if (index?.type !== 'asset') throw new Error('Missing index.html');
        const pages = getPages(en);
        const indexHtml = String(index.source);
        const emit = (fileName: string, source: string) =>
          this.emitFile({ type: 'asset', fileName, source });
        for (const page of pages) {
          const html = renderPageHtml(indexHtml, page);
          if (page.path === '/') index.source = html;
          else emit(`${page.path.slice(1)}.html`, html);
        }
        emit('sitemap.xml', renderSitemap(pages));
        emit('robots.txt', renderRobots());
        emit('llms.txt', renderLlmsTxt(pages));
      },
    },
    offlinePrecache({
      serviceWorkerPath: resolve(__dirname, 'public/sw.js'),
      base,
      publicAssets: ['openapi.json'],
    }),
  ],
  resolve: {
    alias: {
      // In dev mode, resolve @fluxby/* packages to source files for hot-reload
      ...(isDev && {
        '@fluxby/shared': resolve(packagesPath, 'shared/src/index.ts'),
      }),
    },
  },
  server: {
    ...(devHost ? { host: devHost, allowedHosts: [devHost] } : {}),
    port: devPort, // Landing page port
    strictPort: true,
    ...(localHttpsOptions ? { https: localHttpsOptions } : {}),
    ...(useLocalHttps
      ? {
          hmr: {
            host: devHost,
            protocol: 'wss',
            port: devPort,
          },
        }
      : {}),
    // Headers required for SharedArrayBuffer (needed for SQLite WASM in the proxied /app)
    headers: {
      'Content-Security-Policy': "frame-ancestors 'none'",
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
    },
    proxy: {
      // Proxy /app to the web app dev server
      // The web app is configured with base: '/app/' so we forward requests directly
      '/app': {
        target: `${appProtocol}://${appHost}:${webDevPort}`,
        changeOrigin: true,
        secure: false,
        // Enable WebSocket proxy for Vite HMR (Hot Module Replacement)
        // Without this, CSS updates via HMR won't work when accessing /app through the proxy
        ws: true,
      },
      // Proxy API calls for developers building their own interfaces
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      // Keep TypeSafe requests same-origin during local development. The
      // provider does not send CORS headers for arbitrary local hostnames.
      '/typesafe-api': {
        target: 'https://api.typesafe.ai',
        changeOrigin: true,
        rewrite: (requestPath) => requestPath.replace(/^\/typesafe-api/, ''),
      },
    },
  },
  build: {
    outDir: 'dist',
  },
  base, // Dynamic base path for deployment (GitHub Pages)
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
    __DOWNLOAD_VERSION__: JSON.stringify(downloadVersion),
  },
});
