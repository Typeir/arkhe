import { claimTooltipLane } from '@arkhe/core';
import { Tooltip } from '@arkhe/svelte';
import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import BoundState from '@tests/fixtures/svelte/BoundState.svelte';
import NestedTips from '@tests/fixtures/svelte/NestedTips.svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { tap } from '@tests/fixtures/tap';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';

const held = () => screen.getByText(/^held /).textContent;

describe('Tooltip', () => {
  it('shows its hint on hover and describes the trigger', async () => {
    render(Tooltip, {
      content: 'Resistance halves damage.',
      openDelay: 0,
      children: textSnippet('resistance'),
    });
    const trigger = screen.getByRole('button', { name: 'resistance' });
    expect(trigger).toHaveAttribute('type', 'button');
    await userEvent.hover(trigger);
    const hint = await screen.findByRole('tooltip');
    expect(hint).toHaveTextContent('Resistance halves damage.');
    expect(trigger).toHaveAccessibleDescription('Resistance halves damage.');
    expect(
      hint.querySelector('[data-part="arrow"] > [data-part="arrow-tip"]'),
    ).not.toBeNull();
  });

  it('hides on Escape', async () => {
    render(Tooltip, {
      content: 'Hint',
      openDelay: 0,
      closeDelay: 0,
      children: textSnippet('word'),
    });
    await userEvent.hover(screen.getByRole('button', { name: 'word' }));
    await screen.findByRole('tooltip');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull());
  });

  it('mounts its body on first open and keeps it, hidden, after', async () => {
    const { container } = render(Tooltip, {
      content: 'Hint',
      openDelay: 0,
      closeDelay: 0,
      children: textSnippet('word'),
    });
    expect(container.querySelector('[data-part="positioner"]')).toBeNull();
    await userEvent.hover(screen.getByRole('button', { name: 'word' }));
    await screen.findByRole('tooltip');
    await userEvent.keyboard('{Escape}');
    await waitFor(() =>
      expect(
        document.body.querySelector('[data-part="positioner"]'),
      ).toHaveAttribute('hidden'),
    );
    expect(container.querySelector('[data-part="positioner"]')).toBeNull();
  });

  it('takes a snippet as rich phrasing content', async () => {
    render(Tooltip, {
      content: createRawSnippet(() => ({ render: () => '<em>very</em>' })),
      defaultOpen: true,
      children: textSnippet('word'),
    });
    expect(await screen.findByRole('tooltip')).toContainHTML('<em>very</em>');
  });

  it('renders an inline trigger that holds another trigger', async () => {
    render(NestedTips);
    const inner = screen.getByText('inner');
    const outer = inner.parentElement?.closest(
      '[data-part="trigger"]',
    ) as HTMLElement;
    expect(outer).toHaveAttribute('tabindex', '0');
    expect(screen.queryByRole('button')).toBeNull();
    await userEvent.hover(inner);
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Inner');
    expect(outer).toHaveAttribute('data-state', 'closed');
  });

  it('toggles on tap and closes on a tap outside', async () => {
    render(NestedTips);
    const outer = screen.getByText('outer', { exact: false });
    await tap(outer);
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Outer');
    await tap(outer);
    await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull());
    await tap(outer);
    await screen.findByRole('tooltip');
    await tap(screen.getByText('elsewhere'));
    await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull());
  });

  it.each([false, true])(
    'binds open, a function binding vetoes (refuse: %s)',
    async (refuse) => {
      render(BoundState, { kind: 'tooltip', refuse });
      await tap(screen.getByRole('button', { name: 'word' }));
      expect(held()).toBe(`held ${!refuse}`);
      expect(screen.queryByRole('tooltip') !== null).toBe(!refuse);
    },
  );

  it('lets the pointer move onto the hint', async () => {
    render(Tooltip, {
      content: 'Hint',
      openDelay: 0,
      children: textSnippet('word'),
    });
    await userEvent.hover(screen.getByRole('button', { name: 'word' }));
    const hint = await screen.findByRole('tooltip');
    expect(hint.style.pointerEvents).not.toBe('none');
  });

  it('holds the tooltip lane while open and yields it to the next claim', async () => {
    render(Tooltip, {
      content: 'Hint',
      openDelay: 0,
      closeDelay: 0,
      children: textSnippet('word'),
    });
    await userEvent.tab();
    await screen.findByRole('tooltip');
    const other = vi.fn();
    const release = claimTooltipLane(other);
    await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull());
    expect(other).not.toHaveBeenCalled();
    release();
  });
});
