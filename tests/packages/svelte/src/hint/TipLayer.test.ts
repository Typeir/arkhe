import { TipLayer } from '@arkhe/svelte';
import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { isPopoverOpen } from '@tests/fixtures/popover';
import TipChart from '@tests/fixtures/svelte/TipChart.svelte';
import { tap } from '@tests/fixtures/tap';
import { describe, expect, it } from 'vitest';

function shared(): HTMLElement {
  const tip = document.querySelector<HTMLElement>(
    '[data-scope="hint-tip"][data-part="content"][role="tooltip"]:not([id="band"])',
  );
  if (!tip) throw new Error('No shared tip');
  return tip;
}

describe('TipLayer', () => {
  it('portals a hidden shared tip and an anchor into the container', () => {
    render(TipLayer);
    const tip = shared();
    expect(tip).toHaveAttribute('popover', 'hint');
    expect(tip.closest('.arkhe')?.parentElement).toBe(document.body);
    expect(isPopoverOpen(tip)).toBe(false);
    expect(
      document.querySelector('[data-scope="hint-tip"][data-part="anchor"]'),
    ).toHaveAttribute('aria-hidden', 'true');
  });

  it('shows the plain tip of a hovered SVG mark', async () => {
    render(TipChart, { openDelay: 0, placement: 'bottom' });
    await userEvent.hover(
      screen.getByLabelText('Iron').querySelector('rect') as Element,
    );
    await waitFor(() => expect(isPopoverOpen(shared())).toBe(true));
    expect(shared()).toHaveTextContent('Iron12 units');
    expect(shared()).toHaveAttribute('data-placement', 'bottom');
    await userEvent.unhover(screen.getByLabelText('Iron'));
    await waitFor(() => expect(isPopoverOpen(shared())).toBe(false));
  });

  it('shows a rich tip in place and describes the mark with it', async () => {
    render(TipChart, { openDelay: 0 });
    const band = screen.getByLabelText('Band');
    expect(band).toHaveAccessibleDescription('Usual range');
    await userEvent.hover(band);
    await waitFor(() =>
      expect(isPopoverOpen(document.getElementById('band'))).toBe(true),
    );
    expect(isPopoverOpen(shared())).toBe(false);
  });

  it('opens on a tap and closes on a tap outside', async () => {
    render(TipChart);
    await tap(screen.getByLabelText('Iron'));
    expect(isPopoverOpen(shared())).toBe(true);
    await tap(screen.getByText('outside'));
    expect(isPopoverOpen(shared())).toBe(false);
  });

  it('opens on keyboard focus without moving focus, and Escape closes it', async () => {
    render(TipChart);
    await userEvent.tab();
    await userEvent.tab();
    const iron = screen.getByLabelText('Iron');
    expect(iron).toHaveFocus();
    await waitFor(() => expect(isPopoverOpen(shared())).toBe(true));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(isPopoverOpen(shared())).toBe(false));
    expect(iron).toHaveFocus();
  });

  it('closes an open Zag tooltip when it opens', async () => {
    render(TipChart);
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'resistance' })).toHaveFocus();
    expect(await screen.findByText('Halves damage.')).toBeVisible();
    await userEvent.hover(screen.getByLabelText('Iron'));
    await waitFor(() => expect(isPopoverOpen(shared())).toBe(true));
    await waitFor(() =>
      expect(screen.queryByText('Halves damage.')).not.toBeVisible(),
    );
  });

  it('serves the environment container and leaves no tip on unmount', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const { unmount } = render(TipChart, { container });
    expect(container.contains(shared())).toBe(true);
    await tap(screen.getByLabelText('Iron'));
    expect(isPopoverOpen(shared())).toBe(true);
    const tip = shared();
    unmount();
    expect(tip.isConnected).toBe(false);
    container.remove();
  });
});
