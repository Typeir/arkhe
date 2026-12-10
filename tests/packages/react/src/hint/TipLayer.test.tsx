import {
  ArkheEnvironment,
  RichTip,
  richTipAttrs,
  tipAttrs,
  TipLayer,
  Tooltip,
} from '@arkhe/react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { isPopoverOpen } from '@tests/fixtures/popover';
import { tap } from '@tests/fixtures/tap';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

function shared(): HTMLElement {
  const tip = document.querySelector<HTMLElement>(
    '[data-scope="hint-tip"][data-part="content"][role="tooltip"]:not([id="band"])',
  );
  if (!tip) throw new Error('No shared tip');
  return tip;
}

const Chart = () => (
  <svg aria-label='Chart' role='group'>
    <g tabIndex={0} aria-label='Iron' {...tipAttrs('Iron\n12 units')}>
      <rect width={10} height={10} />
    </g>
    <rect aria-label='Band' width={10} height={4} {...richTipAttrs('band')} />
  </svg>
);

describe('TipLayer', () => {
  it('renders nothing on the server', () => {
    expect(renderToString(<TipLayer />)).toBe('');
  });

  it('portals a hidden shared tip and an anchor into the container', () => {
    render(<TipLayer />);
    const tip = shared();
    expect(tip).toHaveAttribute('popover', 'hint');
    expect(tip.closest('.arkhe')?.parentElement).toBe(document.body);
    expect(isPopoverOpen(tip)).toBe(false);
    expect(
      document.querySelector('[data-scope="hint-tip"][data-part="anchor"]'),
    ).toHaveAttribute('aria-hidden', 'true');
  });

  it('shows the plain tip of a hovered SVG mark', async () => {
    render(
      <>
        <Chart />
        <TipLayer openDelay={0} placement='bottom' />
      </>,
    );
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
    render(
      <>
        <Chart />
        <RichTip id='band'>Usual range</RichTip>
        <TipLayer openDelay={0} />
      </>,
    );
    const band = screen.getByLabelText('Band');
    expect(band).toHaveAccessibleDescription('Usual range');
    await userEvent.hover(band);
    const rich = document.getElementById('band');
    await waitFor(() => expect(isPopoverOpen(rich)).toBe(true));
    expect(isPopoverOpen(shared())).toBe(false);
  });

  it('opens on a tap and closes on a tap outside', async () => {
    render(
      <>
        <Chart />
        <p>outside</p>
        <TipLayer />
      </>,
    );
    await tap(screen.getByLabelText('Iron'));
    expect(isPopoverOpen(shared())).toBe(true);
    await tap(screen.getByText('outside'));
    expect(isPopoverOpen(shared())).toBe(false);
  });

  it('opens on keyboard focus without moving focus, and Escape closes it', async () => {
    render(
      <>
        <Chart />
        <TipLayer />
      </>,
    );
    await userEvent.tab();
    const iron = screen.getByLabelText('Iron');
    expect(iron).toHaveFocus();
    await waitFor(() => expect(isPopoverOpen(shared())).toBe(true));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(isPopoverOpen(shared())).toBe(false));
    expect(iron).toHaveFocus();
  });

  it('closes an open Zag tooltip when it opens', async () => {
    render(
      <>
        <Tooltip content='Halves damage.' openDelay={0} closeDelay={0}>
          resistance
        </Tooltip>
        <Chart />
        <TipLayer />
      </>,
    );
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'resistance' })).toHaveFocus();
    expect(await screen.findByText('Halves damage.')).toBeVisible();
    await userEvent.hover(screen.getByLabelText('Iron'));
    await waitFor(() => expect(isPopoverOpen(shared())).toBe(true));
    await waitFor(() =>
      expect(screen.queryByText('Halves damage.')).not.toBeVisible(),
    );
  });

  it('serves the environment container and stops on unmount', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const { unmount } = render(
      <ArkheEnvironment container={container}>
        <Chart />
        <TipLayer />
      </ArkheEnvironment>,
    );
    expect(container.contains(shared())).toBe(true);
    await tap(screen.getByLabelText('Iron'));
    expect(isPopoverOpen(shared())).toBe(true);
    const tip = shared();
    unmount();
    expect(tip.isConnected).toBe(false);
    container.remove();
  });
});
