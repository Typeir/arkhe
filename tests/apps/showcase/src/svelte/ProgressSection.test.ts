import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import ProgressSection from '../../../../../apps/showcase/src/svelte/ProgressSection.svelte';

describe('Svelte ProgressSection', () => {
  it('steps the progress value up and down', async () => {
    render(ProgressSection);
    const bar = screen.getByRole('progressbar', { name: 'Budget' });
    await userEvent.click(screen.getByRole('button', { name: 'More' }));
    expect(bar).toHaveAttribute('aria-valuetext', '7 of 10');
    await userEvent.click(screen.getByRole('button', { name: 'Less' }));
    await userEvent.click(screen.getByRole('button', { name: 'Less' }));
    expect(bar).toHaveAttribute('aria-valuetext', '5 of 10');
  });
});
