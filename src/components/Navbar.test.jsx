import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Navbar, { NAV_LINKS } from './Navbar';

const setup = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Navbar />
    </MemoryRouter>
  );

describe('Navbar mobile menu', () => {
  it('is closed at first and toggles with the menu button', async () => {
    setup();
    expect(document.getElementById('mobile-menu')).toBeNull();
    const btn = screen.getByRole('button', { name: 'Open menu' });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(btn);
    const menu = document.getElementById('mobile-menu');
    expect(menu).not.toBeNull();
    NAV_LINKS.forEach((l) => expect(within(menu).getByRole('link', { name: l.label })).toBeInTheDocument());
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(screen.getByRole('button', { name: 'Close menu' }));
    expect(document.getElementById('mobile-menu')).toBeNull();
  });

  it('closes after choosing a link', async () => {
    setup();
    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    await userEvent.click(within(document.getElementById('mobile-menu')).getByRole('link', { name: 'Watchlist' }));
    expect(document.getElementById('mobile-menu')).toBeNull();
  });

  it('marks the current page link', () => {
    setup('/watchlist');
    const current = screen.getAllByRole('link', { name: 'Watchlist' }).find((a) => a.getAttribute('aria-current') === 'page');
    expect(current).toBeTruthy();
  });
});
