import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/$/, '')
  const rawBase = env.VITE_BASE_PATH?.trim()
  const base = rawBase && rawBase !== '/' ? (rawBase.endsWith('/') ? rawBase : `${rawBase}/`) : '/'

  const schema = {
    '@context': 'https://schema.org',
    '@type': ['WebSite', 'SoftwareApplication'],
    name: 'DroneWar Strategist',
    description:
      'Interactive drone warfare analysis platform. Strategic OSINT on unmanned systems, theaters of operation, cost asymmetry, and lessons from Ukraine, the Middle East, and maritime conflicts.',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    ...(siteUrl ? { url: `${siteUrl}/` } : {}),
  }

  const extraMeta = siteUrl
    ? `
    <link rel="canonical" href="${siteUrl}/" />
    <meta property="og:url" content="${siteUrl}/" />
    <meta property="og:image" content="${siteUrl}/favicon.svg" />
    <meta name="twitter:image" content="${siteUrl}/favicon.svg" />`
    : ''

  const jsonLd = `<script type="application/ld+json">${JSON.stringify(schema)}</script>`

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'html-seo-inject',
        transformIndexHtml(html) {
          return html
            .replace('<!-- SITE_META_EXTRA -->', extraMeta)
            .replace('<!-- JSON_LD -->', jsonLd)
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      target: 'esnext',
    },
  }
})
