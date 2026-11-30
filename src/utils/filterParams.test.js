import { describe, it, expect } from 'vitest';
import { parseFilters, applyFilters, DEFAULT_SORT } from './filterParams';

const p = (s) => new URLSearchParams(s);

describe('parseFilters', () => {
  it('returns defaults for an empty URL', () => {
    expect(parseFilters(p(''))).toEqual({
      sortBy: DEFAULT_SORT,
      selectedRating: null,
      selectedYear: null,
      selectedGenres: [],
      currentPage: 1,
    });
  });

  it('reads every filter', () => {
    const f = parseFilters(p('genres=28,12&year=2020&page=3&sort=vote_average.desc'));
    expect(f.selectedGenres).toEqual([28, 12]);
    expect(f.selectedYear).toBe(2020);
    expect(f.currentPage).toBe(3);
    expect(f.sortBy).toBe('vote_average.desc');
  });

  it('ignores broken values', () => {
    const f = parseFilters(p('genres=abc,,-4,28,28&year=nope&page=-2&sort=hack&rating=999'));
    expect(f.selectedGenres).toEqual([28]);
    expect(f.selectedYear).toBeNull();
    expect(f.currentPage).toBe(1);
    expect(f.sortBy).toBe(DEFAULT_SORT);
    expect(f.selectedRating).toBeNull();
  });

  it('caps the page at 500 (TMDB limit)', () => {
    expect(parseFilters(p('page=9999')).currentPage).toBe(500);
  });
});

describe('applyFilters', () => {
  it('writes only non-default values', () => {
    const next = applyFilters(p(''), { selectedGenres: [28], sortBy: DEFAULT_SORT });
    expect(next.toString()).toBe('genres=28');
  });

  it('resets the page to 1 when a filter changes', () => {
    const next = applyFilters(p('page=4'), { selectedYear: 2019 });
    expect(next.get('page')).toBeNull();
    expect(next.get('year')).toBe('2019');
  });

  it('keeps the page when the page itself changes', () => {
    const next = applyFilters(p('genres=28'), { currentPage: 2 });
    expect(next.get('page')).toBe('2');
    expect(next.get('genres')).toBe('28');
  });

  it('removes a filter set to null', () => {
    const next = applyFilters(p('year=2019&genres=28'), { selectedYear: null });
    expect(next.toString()).toBe('genres=28');
  });
});
