// @vitest-environment node
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import handler, { getTmdbPath } from './tmdb.js';

const makeRes = () => {
  const res = { headers: {}, statusCode: 200, body: undefined };
  res.setHeader = (k, v) => { res.headers[k] = v; };
  res.status = (c) => { res.statusCode = c; return res; };
  res.json = (o) => { res.body = o; return res; };
  res.send = (b) => { res.body = b; return res; };
  return res;
};

describe('getTmdbPath', () => {
  it('accepts normal TMDB paths', () => {
    expect(getTmdbPath('/api/tmdb/movie/550?x=1')).toBe('movie/550');
    expect(getTmdbPath('/api/tmdb/discover/movie')).toBe('discover/movie');
    expect(getTmdbPath('/api/tmdb/trending/movie/week')).toBe('trending/movie/week');
  });
  it('rejects unknown roots, traversal and odd characters', () => {
    expect(getTmdbPath('/api/tmdb/account/1')).toBeNull();
    expect(getTmdbPath('/api/tmdb/')).toBeNull();
    expect(getTmdbPath('/api/tmdb/movie/..%2Faccount')).toBeNull();
    expect(getTmdbPath('/api/tmdb/movie/%2e%2e/account')).toBeNull();
    expect(getTmdbPath('/api/tmdb/movie/55 0')).toBeNull();
  });
});

describe('handler', () => {
  beforeEach(() => { process.env.TMDB_API_KEY = 'server-key'; });
  afterEach(() => { delete process.env.TMDB_API_KEY; vi.restoreAllMocks(); });

  it('only allows GET', async () => {
    const res = makeRes();
    await handler({ method: 'POST', url: '/api/tmdb/movie/1' }, res);
    expect(res.statusCode).toBe(405);
  });

  it('fails clearly when the key is missing', async () => {
    delete process.env.TMDB_API_KEY;
    const res = makeRes();
    await handler({ method: 'GET', url: '/api/tmdb/movie/1' }, res);
    expect(res.statusCode).toBe(500);
  });

  it('forwards the query, adds the server key and drops a client key', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true, status: 200, text: async () => '{"id":1}', headers: { get: () => 'application/json' },
    });
    vi.stubGlobal('fetch', fetchMock);
    const res = makeRes();
    await handler({ method: 'GET', url: '/api/tmdb/movie/1?page=2&api_key=evil' }, res);
    const url = fetchMock.mock.calls[0][0];
    expect(url).toContain('https://api.themoviedb.org/3/movie/1?');
    expect(url).toContain('page=2');
    expect(url).toContain('api_key=server-key');
    expect(url).not.toContain('evil');
    expect(res.statusCode).toBe(200);
    expect(res.body).toBe('{"id":1}');
    expect(res.headers['Cache-Control']).toContain('s-maxage');
  });

  it('passes through upstream errors without caching them', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false, status: 404, text: async () => '{"status_message":"x"}', headers: { get: () => 'application/json' },
    }));
    const res = makeRes();
    await handler({ method: 'GET', url: '/api/tmdb/movie/999' }, res);
    expect(res.statusCode).toBe(404);
    expect(res.headers['Cache-Control']).toBeUndefined();
  });

  it('returns 502 when TMDB cannot be reached', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('down')));
    const res = makeRes();
    await handler({ method: 'GET', url: '/api/tmdb/movie/1' }, res);
    expect(res.statusCode).toBe(502);
  });
});

import { getTmdbPath as _g } from './tmdb.js';
import { it as _it, expect as _expect } from 'vitest';
_it('reads the sub-path from the rewrite query', () => {
  _expect(_g('/api/tmdb?path=movie/popular&page=2')).toBe('movie/popular');
  _expect(_g('/api/tmdb?path=account/1')).toBeNull();
});
