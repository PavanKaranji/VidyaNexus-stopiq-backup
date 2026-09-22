export function apiBaseUrl(value, production) {
  const configured = value?.trim();
  if (production && !configured) throw new Error('VITE_NEON_API_BASE_URL is required for production builds.');
  const url = new URL(configured || 'http://127.0.0.1:4000');
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash || url.pathname !== '/') {
    throw new Error('VITE_NEON_API_BASE_URL must be an API origin, without a path or credentials.');
  }
  if (production && (url.protocol !== 'https:' || ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))) {
    throw new Error('VITE_NEON_API_BASE_URL must be a public HTTPS origin for production builds.');
  }
  return url.origin;
}
