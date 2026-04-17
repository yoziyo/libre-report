import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const distDir = resolve(process.cwd(), 'dist')
const siteUrl = (process.env.SITE_URL ?? process.env.VITE_SITE_URL ?? '').trim().replace(/\/+$/, '')
const basePath = normalizeBasePath(process.env.VITE_BASE_PATH ?? '/')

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
await writeFile(resolve(distDir, '.nojekyll'), '', 'utf8')
await writeFile(resolve(distDir, '404.html'), build404Html(basePath), 'utf8')

function normalizeBasePath(value) {
  const trimmed = value.trim()
  if (!trimmed || trimmed === '/') return '/'
  return `/${trimmed.replace(/^\/+|\/+$/g, '')}/`
}

function build404Html(normalizedBasePath) {
  return `<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="utf-8" />
    <title>Redirecting…</title>
    <meta name="robots" content="noindex" />
    <script type="text/javascript">
      (function () {
        var l = window.location;
        var basePath = ${JSON.stringify(normalizedBasePath)};
        var origin = l.protocol + '//' + l.hostname + (l.port ? ':' + l.port : '');
        var prefix = basePath === '/' ? '/' : basePath;
        var path = l.pathname.indexOf(prefix) === 0 ? l.pathname.slice(prefix.length) : l.pathname.slice(1);
        var target =
          origin +
          prefix +
          '?' +
          '/' +
          path.replace(/&/g, '~and~') +
          (l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : '') +
          l.hash;
        l.replace(target);
      })();
    </script>
  </head>
  <body></body>
</html>
`
}
