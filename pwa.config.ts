import { defineConfig } from '@/types/config';

export default defineConfig({
  manifest: {
    id: '/',
    name: 'STAR',
    short_name: 'STAR',
    description: 'Sekolah Takhassus AL Quran',
    dir: 'auto',
    lang: 'en-US',
    background_color: '#fff',
    theme_color: '#fff',
    display: 'standalone',
    orientation: 'natural',
    scope: '/',
    start_url: '/?utm_source=homescreen',
    prefer_related_applications: false,
    shortcuts: [
      {
        name: 'STAR',
        short_name: 'STAR',
        description: 'Sekolah Takhassus Al Quran',
        url: 'https://www.pondokperak.eu.org/',
      },
    ],
  },

  pwa: {
    logs: true,
  },

  // OneSignal is only available if you are using cloudflare workers
  oneSignal: {
    enabled: false, // To enable OneSignal, set this to true
    appId: '********-****-****-****-************', // Replace with your OneSignal App Id
    allowLocalhostAsSecureOrigin: true,
  },

  // Please replace with your blog url if you are using CDN (JsDelivr)
  origin: 'https://www.pondokperak.eu.org/',
});
