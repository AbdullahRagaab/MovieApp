import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TrailerButton from './TrailerButton';

const videos = { results: [{ site: 'YouTube', key: 'abcdef12345', type: 'Trailer', official: true }] };

describe('TrailerButton', () => {
  it('renders nothing without a trailer', () => {
    const { container } = render(<TrailerButton videos={{ results: [] }} title="X" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('opens the trailer and closes with the button or Escape', async () => {
    render(<TrailerButton videos={videos} title="Alien" />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /watch trailer/i }));
    expect(screen.getByRole('dialog', { name: 'Alien trailer' })).toBeInTheDocument();
    expect(screen.getByTitle('Alien trailer').getAttribute('src')).toContain('abcdef12345');
    await userEvent.click(screen.getByRole('button', { name: 'Close trailer' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /watch trailer/i }));
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
