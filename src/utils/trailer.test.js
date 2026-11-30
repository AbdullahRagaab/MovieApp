import { describe, it, expect } from 'vitest';
import { pickTrailer, trailerEmbedUrl } from './trailer';

const v = (o) => ({ site: 'YouTube', key: 'abcdef12345', type: 'Trailer', official: true, ...o });

describe('pickTrailer', () => {
  it('returns null with no videos', () => {
    expect(pickTrailer(undefined)).toBeNull();
    expect(pickTrailer({ results: [] })).toBeNull();
  });
  it('ignores non-YouTube and non-trailer clips', () => {
    expect(pickTrailer({ results: [v({ site: 'Vimeo' }), v({ type: 'Featurette' })] })).toBeNull();
  });
  it('rejects unsafe keys', () => {
    expect(pickTrailer({ results: [v({ key: '"><script>' })] })).toBeNull();
  });
  it('prefers official trailer over teaser and unofficial', () => {
    const best = v({ key: 'official_tr1' });
    const r = { results: [v({ type: 'Teaser', key: 'teaser_key1' }), v({ official: false, key: 'unoff_trail1' }), best] };
    expect(pickTrailer(r)).toBe(best);
  });
  it('falls back to a teaser', () => {
    const t = v({ type: 'Teaser', key: 'teaser_key1' });
    expect(pickTrailer({ results: [t] })).toBe(t);
  });
  it('builds a privacy-friendly embed URL', () => {
    expect(trailerEmbedUrl(v({}))).toContain('youtube-nocookie.com/embed/abcdef12345');
  });
});
