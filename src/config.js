/**
 * API base URL.
 * - Development + VITE_DEV_PROXY: use relative `/api` (Vite proxies to VITE_PROXY_TARGET).
 * - Production / no proxy: full origin from VITE_API_ORIGIN or default host below.
 */
const PROD_DEFAULT_ORIGIN = 'https://dinehbekeyahtours-api.4dmdemos.com'

const USE_DEV_PROXY =
  import.meta.env.DEV &&
  (import.meta.env.VITE_DEV_PROXY === 'true' ||
    import.meta.env.VITE_DEV_PROXY === '1')

const explicitOrigin = import.meta.env.VITE_API_ORIGIN?.trim()

export const API_ORIGIN = USE_DEV_PROXY
  ? ''
  : (explicitOrigin || PROD_DEFAULT_ORIGIN).replace(/\/$/, '')

export const API_BASE_URL = USE_DEV_PROXY ? '/api' : `${API_ORIGIN}/api`

/** Uploaded files (e.g. uploads/...) — same rules as API origin */
export function assetUrl(path) {
  if (path == null || path === '') return ''
  const p = String(path).replace(/^\//, '')
  if (USE_DEV_PROXY) return `/${p}`
  return `${API_ORIGIN}/${p}`
}
