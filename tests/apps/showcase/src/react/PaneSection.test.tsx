import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { PaneSection } from '../../../../../apps/showcase/src/react/PaneSection';

describe('React PaneSection', () => {
  it('ties each bar to the pane it sizes', () => {
    render(<PaneSection />);
    const side = screen.getByRole('separator', { name: 'Resize layers' });
    const pane = screen.getByText('Layers, 220 px');
    expect(side).toHaveAttribute('aria-controls', pane.id);
    expect(pane).toHaveStyle({ inlineSize: '220px' });
    expect(
      screen.getByRole('separator', { name: 'Resize notes' }),
    ).toHaveAttribute('aria-orientation', 'horizontal');
  });

  it('resizes the panes from the keyboard', async () => {
    render(<PaneSection />);
    screen.getByRole('separator', { name: 'Resize layers' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByText('Layers, 236 px')).toBeInTheDocument();
    screen.getByRole('separator', { name: 'Resize notes' }).focus();
    await userEvent.keyboard('{ArrowUp}');
    expect(screen.getByText('Notes, 112 px')).toHaveStyle({
      blockSize: '112px',
    });
  });
});
