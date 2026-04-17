import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const distDir = resolve(process.cwd(), 'dist')
const siteUrl = (process.env.SITE_URL ?? process.env.VITE_SITE_URL ?? '').trim().replace(/\/+$/, '')

await mkdir(distDir, { recursive: true })

const robotsLines = [
  'User-agent: *',
  'Allow: /',
]

if (siteUrl) {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`

  await writeFile(resolve(distDir, 'sitemap.xml'), sitemap, 'utf8')
  robotsLines.push(`Sitemap: ${siteUrl}/sitemap.xml`)
} else {
  robotsLines.push('# Set VITE_SITE_URL or SITE_URL during build to generate sitemap.xml')
}

await writeFile(resolve(distDir, 'robots.txt'), `${robotsLines.join('\n')}\n`, 'utf8')
