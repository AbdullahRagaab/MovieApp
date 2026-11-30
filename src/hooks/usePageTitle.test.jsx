import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { usePageTitle } from './usePageTitle';

describe('usePageTitle', () => {
  it('sets the title with the site name', () => {
    renderHook(() => usePageTitle('Movies'));
    expect(document.title).toBe('Movies | Filmorama');
  });
  it('uses the site name alone when there is no title', () => {
    renderHook(() => usePageTitle(undefined));
    expect(document.title).toBe('Filmorama');
  });
});
