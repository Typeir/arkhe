import { render, screen, waitFor } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import TipSection from '../../../../../apps/showcase/src/svelte/TipSection.svelte';

describe('Svelte TipSection', () => {
  it('describes every bar, the band and the term, served by one layer', async () => {
    render(TipSection);
    const chart = screen.getByRole('group', { name: 'Stock' });
    const bars = chart.querySelectorAll('[data-arkhe-tip]');
    expect(bars).toHaveLength(4);
    expect(bars[0]?.getAttribute('aria-description')).toBe('Iron\n12 units');
    const band = screen.getByLabelText('Usual range');
    const rich = document.getElementById(
      band.getAttribute('data-arkhe-tip-id') ?? '',
    );
    expect(rich?.getAttribute('popover')).toBe('hint');
    expect(rich).toHaveTextContent('Usual range, with its middle marked.');
    expect(screen.getByText('spread')).toHaveAttribute('data-arkhe-tip', '');
    await waitFor(() => {
      expect(
        document.querySelectorAll(
          '[data-scope="hint-tip"][data-part="anchor"]',
        ),
      ).toHaveLength(1);
    });
  });
});
