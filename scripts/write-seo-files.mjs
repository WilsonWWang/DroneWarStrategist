import { writeFileSync, readFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const dist = resolve(root, 'dist')

function readSiteUrlFromDotEnv() {
  const envPath = resolve(root, '.env')
  if (!existsSync(envPath)) return ''
  const text = readFileSync(envPath, 'utf8')
  for (const line of text.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const m = trimmed.match(/^VITE_SITE_URL\s*=\s*(.*)$/)
    if (m) return m[1].trim().replace(/^["']|["']$/g, '')
  }
  return ''
}

const base = (process.env.VITE_SITE_URL || readSiteUrlFromDotEnv()).replace(/\/$/, '')
const routes = ['/', '/map', '/drones', '/operations', '/analysis', '/about']

if (!existsSync(dist)) {
  console.warn('[write-seo-files] dist/ missing — run vite build first')
  process.exit(0)
}

const robots = `User-agent: *
Allow: /

${base ? `Sitemap: ${base}/sitemap.xml` : '# After you set VITE_SITE_URL in .env, rebuild to emit sitemap.xml with absolute URLs.'}
`

let sitemap
if (base) {
  sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((p) => {
    const loc = p === '/' ? `${base}/` : `${base}${p}`
    const priority = p === '/' ? '1.0' : '0.85'
    return `  <url><loc>${loc}</loc><changefreq>weekly</changefreq><priority>${priority}</priority></url>`
  })
  .join('\n')}
</urlset>
`
} else {
  sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
</urlset>
`
  console.warn('[write-seo-files] VITE_SITE_URL is not set — sitemap.xml has no URLs. Add VITE_SITE_URL to .env and rebuild for production SEO.')
}

writeFileSync(resolve(dist, 'robots.txt'), robots)
writeFileSync(resolve(dist, 'sitemap.xml'), sitemap)
console.log('[write-seo-files] wrote dist/robots.txt and dist/sitemap.xml')
