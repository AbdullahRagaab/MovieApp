/**
 * Pick the best YouTube trailer from a TMDB `videos` object.
 * Prefers an official "Trailer", then any "Trailer", then a "Teaser".
 * Returns null when there is nothing playable.
 */
export const pickTrailer = (videos) => {
  const list = Array.isArray(videos?.results) ? videos.results : [];
  const youtube = list.filter(
    (v) => v && v.site === 'YouTube' && typeof v.key === 'string' && /^[\w-]{6,20}$/.test(v.key)
  );
  const rank = (v) =>
    (v.type === 'Trailer' ? 0 : v.type === 'Teaser' ? 2 : 4) + (v.official ? 0 : 1);
  const sorted = [...youtube]
    .filter((v) => v.type === 'Trailer' || v.type === 'Teaser')
    .sort((a, b) => rank(a) - rank(b));
  return sorted[0] || null;
};

export const trailerEmbedUrl = (video) =>
  `https://www.youtube-nocookie.com/embed/${video.key}?autoplay=1&rel=0`;
