/**
 * Runs after `vite build`. Writes every page as real HTML with its own title,
 * description and structured data, so search engines and link previews can read
 * the site without running JavaScript. Also writes the sitemap and robots.txt.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { prerenderToNodeStream } from 'react-dom/static'
import { createServer } from 'vite'

const dist = path.resolve('dist')
const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' })

try {
  const { createApp, getSeo, pages, SITE_URL, structuredData } = await vite.ssrLoadModule('/src/entry-server.tsx')
  const template = await readFile(path.join(dist, 'index.html'), 'utf8')
  const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

  const head = (route, exists) => {
    const { title, description } = getSeo(route)
    const url = `${SITE_URL}${route}`
    if (!exists) return `<title>${escape(title)}</title>\n    <meta name="robots" content="noindex" />`
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': structuredData(route) }).replace(/</g, '\\u003c')
    return [
      `<title>${escape(title)}</title>`,
      `<meta name="description" content="${escape(description)}" />`,
      `<link rel="canonical" href="${url}" />`,
      '<meta property="og:type" content="website" />',
      '<meta property="og:site_name" content="Glory Tunes" />',
      `<meta property="og:title" content="${escape(title)}" />`,
      `<meta property="og:description" content="${escape(description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${SITE_URL}/images/share.jpg" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta property="og:image:alt" content="Glory Tunes Custom Songs logo beside a stage microphone" />',
      '<meta name="twitter:card" content="summary_large_image" />',
      `<script type="application/ld+json">${json}</script>`,
    ].join('\n    ')
  }

  async function render(route) {
    const { prelude } = await prerenderToNodeStream(createApp(route), {
      progressiveChunkSize: Infinity,
      onError(error) { throw error },
    })
    let html = ''
    for await (const chunk of prelude) html += chunk
    if (!html.includes('<h1')) throw new Error(`${route} rendered without a heading`)
    return html
  }

  const seoBlock = /<!--seo-->[\s\S]*<!--\/seo-->/
  const root = '<div id="root"></div>'
  if (!seoBlock.test(template) || !template.includes(root)) throw new Error('index.html is missing the seo block or root element')

  const routes = Object.keys(pages)
  for (const route of [...routes, '/404']) {
    const html = await render(route)
    const file = route === '/404' ? '404.html' : path.join(route, 'index.html')
    const target = path.join(dist, file)
    await mkdir(path.dirname(target), { recursive: true })
    await writeFile(target, template.replace(seoBlock, () => head(route, routes.includes(route))).replace(root, () => `<div id="root">${html}</div>`))
  }

  const urls = routes.map((route) => `  <url><loc>${SITE_URL}${route}</loc></url>`).join('\n')
  await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
  console.log(`Prerendered ${routes.length} pages, 404, sitemap and robots.txt`)
} finally {
  await vite.close()
}
