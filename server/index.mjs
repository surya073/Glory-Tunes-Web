import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { handleInquiry } from './inquiry.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const envFile = path.join(root, '.env')
if (existsSync(envFile)) process.loadEnvFile(envFile)

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.mp3': 'audio/mpeg',
}

const statFile = (file) => {
  const stat = statSync(file, { throwIfNoEntry: false })
  return stat?.isFile() ? stat : null
}

function serveStatic(req, res) {
  let pathname
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
  } catch {
    return res.writeHead(400).end()
  }
  let file = path.join(dist, pathname)
  if ((file !== dist && !file.startsWith(dist + path.sep)) || pathname.includes('\0')) return res.writeHead(403).end()

  let stat = statFile(file)
  if (!stat) {
    // Page routes such as /services fall back to the app; missing files are real 404s.
    if (path.extname(pathname)) return res.writeHead(404).end('Not found')
    file = path.join(dist, 'index.html')
    stat = statFile(file)
    if (!stat) return res.writeHead(500).end('Run "npm run build" first.')
  }

  const headers = {
    'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream',
    'Cache-Control': pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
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

const port = Number(process.env.PORT) || 8080
createServer((req, res) => {
  if (req.url.split('?')[0] === '/api/inquiry') return handleInquiry(req, res)
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405).end()
  serveStatic(req, res)
}).listen(port, () => {
  console.log(`Glory Tunes running at http://localhost:${port}`)
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) console.warn('SMTP_USER / SMTP_PASS are not set: inquiry emails are disabled.')
})
