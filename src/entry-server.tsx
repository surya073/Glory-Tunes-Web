import { StaticRouter } from 'react-router-dom'
import App from './App'

/** Used only at build time by scripts/prerender.mjs. */
export const createApp = (path: string) => <StaticRouter location={path}><App /></StaticRouter>
export { getSeo, pages, SITE_URL, structuredData } from './data/seo'
