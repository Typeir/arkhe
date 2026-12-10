import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ProgressSection } from '../../../../../apps/showcase/src/react/ProgressSection';

describe('React ProgressSection', () => {
  it('steps the progress value up and down', async () => {
    render(<ProgressSection />);
    const bar = screen.getByRole('progressbar', { name: 'Budget' });
    await userEvent.click(screen.getByRole('button', { name: 'More' }));
    expect(bar).toHaveAttribute('aria-valuetext', '7 of 10');
    await userEvent.click(screen.getByRole('button', { name: 'Less' }));
    await userEvent.click(screen.getByRole('button', { name: 'Less' }));
    expect(bar).toHaveAttribute('aria-valuetext', '5 of 10');
  });
});
