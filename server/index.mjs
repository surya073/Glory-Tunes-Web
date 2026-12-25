import { createReadStream, existsSync, statSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzip } from 'node:zlib'
import { promisify } from 'node:util'
import { handleInquiry } from './inquiry.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const envFile = path.join(root, '.env')
if (existsSync(envFile)) process.loadEnvFile(envFile)

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2', '.mp3': 'audio/mpeg',
}

const statFile = (file) => {
  const stat = statSync(file, { throwIfNoEntry: false })
  return stat?.isFile() ? stat : null
}

/** Public address used in canonical links, share previews and the sitemap. */
function siteUrl(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, '')
  const host = /^[a-z\d.-]+(:\d+)?$/i.test(req.headers.host ?? '') ? req.headers.host.replace(/:443$/, '') : 'localhost'
  return `${/^(localhost|127\.)/.test(host) ? 'http' : 'https'}://${host}`
}

const compress = promisify(gzip)
const gzipCache = new Map()

/** HTML, scripts, styles and the sitemap: filled in with the site address and gzipped. */
async function serveText(req, res, file, status) {
  const immutable = file.startsWith(path.join(dist, 'assets') + path.sep)
  const useGzip = /\bgzip\b/.test(req.headers['accept-encoding'] ?? '')
  let body = useGzip ? gzipCache.get(file) : undefined
  if (!body) {
    const source = await readFile(file)
    body = immutable ? source : Buffer.from(source.toString('utf8').replaceAll('%SITE_URL%', siteUrl(req)))
    if (useGzip) body = await compress(body)
    // Only fixed build files are cached; pages can differ by address.
    if (useGzip && immutable) gzipCache.set(file, body)
  }
  res.writeHead(status, {
    'Content-Type': TYPES[path.extname(file)],
    'Content-Length': body.length,
    'Cache-Control': immutable ? 'public, max-age=31536000, immutable' : 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    Vary: 'Accept-Encoding',
    ...(useGzip && { 'Content-Encoding': 'gzip' }),
  })
  res.end(req.method === 'HEAD' ? undefined : body)
}

async function serveStatic(req, res) {
  let pathname
  let search
  try {
    const url = new URL(req.url, 'http://localhost')
    pathname = decodeURIComponent(url.pathname)
    search = url.search
  } catch {
    return res.writeHead(400).end()
  }
  let file = path.join(dist, pathname)
  if ((file !== dist && !file.startsWith(dist + path.sep)) || pathname.includes('\0')) return res.writeHead(403).end()

  let stat = statFile(file)
  if (!stat) {
    // Pages are prerendered as <route>/index.html. Each has one address, without a trailing slash.
    const page = path.join(file, 'index.html')
    if (!path.extname(pathname) && statFile(page)) {
      if (pathname !== '/' && pathname.endsWith('/')) {
        return res.writeHead(301, { Location: `/${path.relative(dist, file).split(path.sep).join('/')}${search}` }).end()
      }
      return serveText(req, res, page, 200)
    }
    const missing = path.join(dist, '404.html')
    if (!statFile(missing)) return res.writeHead(500).end('Run "npm run build" first.')
    return path.extname(pathname) ? res.writeHead(404).end('Not found') : serveText(req, res, missing, 404)
  }
  if (/\.(html|js|css|xml|txt)$/.test(file)) return serveText(req, res, file, 200)

  const headers = {
    'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream',
    'Cache-Control': pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=86400',
    'Last-Modified': stat.mtime.toUTCString(),
    'X-Content-Type-Options': 'nosniff',
    'Accept-Ranges': 'bytes',
  }

  // Range support is what lets the audio player seek.
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '')
  let start = 0
  let end = stat.size - 1
  let status = 200
  if (range && (range[1] || range[2])) {
    start = range[1] ? Number(range[1]) : Math.max(0, stat.size - Number(range[2]))
    if (range[1] && range[2]) end = Math.min(end, Number(range[2]))
    if (start > end) return res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` }).end()
    status = 206
    headers['Content-Range'] = `bytes ${start}-${end}/${stat.size}`
  } else if (new Date(req.headers['if-modified-since'] ?? 0) >= new Date(headers['Last-Modified'])) {
    return res.writeHead(304, headers).end()
  }

  res.writeHead(status, { ...headers, 'Content-Length': end - start + 1 })
  if (req.method === 'HEAD') return res.end()
  const stream = createReadStream(file, { start, end })
  stream.on('error', () => res.destroy())
  res.on('close', () => stream.destroy())
  stream.pipe(res)
}

const port = Number(process.env.X_ZOHO_CATALYST_LISTEN_PORT || process.env.PORT) || 8080
createServer((req, res) => {
  if (req.url.split('?')[0] === '/api/inquiry') return handleInquiry(req, res)
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405).end()
  serveStatic(req, res).catch((error) => {
    console.error('Request failed:', error.message)
    if (!res.headersSent) res.writeHead(500)
    res.end()
  })
}).listen(port, () => {
  console.log(`Glory Tunes running at http://localhost:${port}`)
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) console.warn('SMTP_USER / SMTP_PASS are not set: inquiry emails are disabled.')
})
