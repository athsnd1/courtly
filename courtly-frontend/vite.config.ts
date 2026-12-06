import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { VitePWA } from "vite-plugin-pwa";
import Sitemap from 'vite-plugin-sitemap';

//! add site to google search console to complete seo

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss(),
    Sitemap({
      hostname: 'https://courtly-orcin.vercel.app',
      dynamicRoutes: ['/', '/sign-up', '/sign-in', '/privacy', '/terms'],
      generateRobotsTxt: true,
      robots: [{ userAgent: '*', allow: '/', disallow: ['/dashboard'] }],
    }),
    VitePWA({
      strategies: 'generateSW',
      injectRegister: 'auto',
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon-180x180.png'],
      manifest: {
        name: 'Courtly',
        short_name: 'Courtly',
        description: 'A case management platform',
        theme_color: '#0F2557',
        background_color: '#F6F7FC',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/maskable-icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src")
    }
  }
})
