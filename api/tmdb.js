// Vercel serverless function: forwards GET /api/tmdb/<path>?<query> to TMDB
// and adds the API key on the server, so the key is never sent to the browser.
// Needs the TMDB_API_KEY environment variable (a TMDB v3 key).

const TMDB_BASE = 'https://api.themoviedb.org/3';
const ALLOWED_ROOTS = new Set(['movie', 'tv', 'person', 'discover', 'search', 'trending', 'genre']);

/** Turn the request URL into a safe TMDB path, or null if it is not allowed. */
export const getTmdbPath = (url) => {
  const u = new URL(url, 'http://localhost');
  // On Vercel the rewrite passes the sub-path as ?path=...; locally it is in the pathname.
  const rest = u.searchParams.get('path') ?? u.pathname.replace(/^\/api\/tmdb\/?/, '');
  const parts = rest.split('/').filter(Boolean);
  if (parts.length === 0 || !ALLOWED_ROOTS.has(parts[0])) return null;
  if (!parts.every((p) => /^[A-Za-z0-9_-]+$/.test(p))) return null;
  return parts.join('/');
};

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const key = process.env.TMDB_API_KEY;
  if (!key) {
    return res.status(500).json({ error: 'TMDB_API_KEY is not set on the server' });
  }

  const path = getTmdbPath(req.url);
  if (!path) {
    return res.status(404).json({ error: 'Not found' });
  }

  const incoming = new URL(req.url, 'http://localhost').searchParams;
  const params = new URLSearchParams();
  for (const [name, value] of incoming) {
    if (name !== 'api_key' && name !== 'path') params.append(name, value);
  }
  params.set('api_key', key);

  try {
    const upstream = await fetch(`${TMDB_BASE}/${path}?${params.toString()}`, {
      headers: { Accept: 'application/json' },
    });
    const body = await upstream.text();
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json');
    if (upstream.ok) {
      res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    }
    return res.status(upstream.status).send(body);
  } catch {
    return res.status(502).json({ error: 'Could not reach TMDB' });
  }
}
