import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { VitePWA } from "vite-plugin-pwa";
import { storageImageCachePattern } from "./src/lib/storageImageCache";

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const storageOrigin = env.VITE_SUPABASE_URL
    ? new URL(env.VITE_SUPABASE_URL).origin
    : null;
  return ({
  // Keep small WebP icons out of the initial JavaScript so lazy loading works.
  build: { assetsInlineLimit: 0 },
  css: { postcss: path.resolve(__dirname, "config") },
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(), 
    mode === "development" && componentTagger(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
      workbox: {
        cacheId: 'passe-batalha-tokens-v1',
        globPatterns: ['**/*.{js,css,html,woff2}'],
        // The dev server serves modules on demand; its worker directory contains no built assets.
        ...(command === 'serve' ? { globPatterns: [] } : {}),
        // Artwork is cached when viewed, rather than all downloaded at installation.
        globIgnores: ['**/*.webp'],
        runtimeCaching: [{
          urlPattern: ({ request, url, sameOrigin }) => sameOrigin &&
            request.destination === 'image' &&
            /\.(?:webp|png|jpe?g|svg)$/i.test(url.pathname) &&
            (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/images/optimized/')),
          handler: 'CacheFirst',
          options: {
            cacheName: 'local-artwork-v1',
            cacheableResponse: { statuses: [200] },
            expiration: {
              maxEntries: 100,
              maxAgeSeconds: 30 * 24 * 60 * 60,
              purgeOnQuotaError: true,
            },
          },
        }, {
          // Profiles may reference portraits hosted in a different Supabase project.
          urlPattern: storageImageCachePattern(storageOrigin),
          handler: 'CacheFirst' as const,
          options: {
            cacheName: 'supabase-public-portraits-v1',
            cacheableResponse: { statuses: [0, 200] },
            expiration: {
              maxEntries: 100,
              maxAgeSeconds: 30 * 24 * 60 * 60,
              purgeOnQuotaError: true,
            },
          },
        }],
      },
      manifest: {
        name: 'Passe de Batalha',
        short_name: 'Passe de Batalha',
        lang: 'pt-BR',
        description: 'Gamifique sua vida e evolua em 5 áreas.',
        theme_color: '#f9fafb', // Superfície do tema claro
        background_color: '#f9fafb',
        display: 'standalone',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      devOptions: {
        enabled: true,
        resolveTempFolder: () => path.resolve(__dirname, "node_modules/.cache/passe-batalha-pwa")
      }
    })
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  });
});
