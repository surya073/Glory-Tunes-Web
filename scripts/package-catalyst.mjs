/**
 * Builds the Catalyst AppSail package in .catalyst/appsail.
 * Uses only files tracked by git, so ignored files (.env, unpublished songs)
 * can never be uploaded. Mail settings come from .env and go into
 * app-config.json, which Catalyst reads as environment variables.
 */
import { execFileSync, execSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const out = path.join(root, '.catalyst')
const source = path.join(out, 'source')
const app = path.join(out, 'appsail')
const build = path.join(app, 'build')

if (existsSync('.env')) process.loadEnvFile('.env')
for (const dir of [source, app]) rmSync(dir, { recursive: true, force: true })
mkdirSync(build, { recursive: true })

const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter((f) => f && existsSync(f))
for (const file of tracked) cpSync(file, path.join(source, file), { recursive: true })
symlinkSync(path.join(root, 'node_modules'), path.join(source, 'node_modules'), 'junction')
execSync('npm run build', { cwd: source, stdio: 'inherit' })

cpSync(path.join(source, 'dist'), path.join(build, 'dist'), { recursive: true })
cpSync(path.join(source, 'server'), path.join(build, 'server'), { recursive: true })

// The server needs a single library; the rest is already bundled into dist.
const { dependencies } = JSON.parse(readFileSync('package.json', 'utf8'))
writeFileSync(path.join(build, 'package.json'), JSON.stringify({ name: 'glory-tunes-server', private: true, type: 'module', dependencies: { nodemailer: dependencies.nodemailer } }, null, 2))
execSync('npm install --omit=dev --no-audit --no-fund', { cwd: build, stdio: 'inherit' })

const env = Object.fromEntries(
  ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'INQUIRY_TO', 'SITE_URL']
    .map((key) => [key, process.env[key]])
    .filter(([, value]) => value),
)
// Catalyst adds the visitor's address as the last X-Forwarded-For entry. Without
// this, every visitor would share a single rate limit.
env.TRUST_PROXY = '1'
writeFileSync(path.join(app, 'app-config.json'), JSON.stringify({
  command: 'node server/index.mjs', build_path: build, stack: 'node22', memory: 256, catalyst_auth: false, env_variables: env, scripts: {},
}, null, 2))
writeFileSync(path.join(out, 'catalyst.json'), JSON.stringify({ appsail: [{ name: 'glory-tunes', source: 'appsail' }] }, null, 2))
// Links the folder to the project, as `catalyst init` would; that command is blocked in CI.
writeFileSync(path.join(out, '.catalystrc'), JSON.stringify({
  defaults: { project: 1, env: 1 },
  actives: { project: 1, env: 1 },
  projects: [{
    idx: 1, id: '70701000000013059', name: 'Glory-tunes-web', timezone: 'Asia/Kolkata',
    domain: { id: '50049456340', name: 'glory-tunes-web-60102463060.development' },
    env: [{ idx: 1, id: '60102463060', name: 'Development', type: 3 }],
  }],
}, null, 2))

rmSync(path.join(source, 'node_modules'), { force: true })
rmSync(source, { recursive: true, force: true })
console.log(`Package ready. Settings included: ${Object.keys(env).join(', ')}`)
