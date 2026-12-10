// @vitest-environment jsdom
import { HintNode } from '@arkhe/core';
import { isPopoverOpen } from '@tests/fixtures/popover';
import { attrs, pointer, useTipPage } from '@tests/fixtures/tipPage';
import { describe, expect, it, vi } from 'vitest';

const setup = useTipPage();

describe('TipDelegate on hover', () => {
  it('opens after the delay, filled from the mark, above it', () => {
    const { bar, tip, anchor } = setup();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(399);
    expect(isPopoverOpen(tip)).toBe(false);
    vi.advanceTimersByTime(1);
    expect(isPopoverOpen(tip)).toBe(true);
    expect(tip.querySelector('[data-part="heading"]')?.textContent).toBe(
      'Iron',
    );
    expect(tip.querySelector('[data-part="body"]')?.textContent).toBe(
      '12 units',
    );
    expect(tip.getAttribute('data-placement')).toBe('top');
    expect(tip.hasAttribute('data-side')).toBe(true);
    expect(anchor.style.getPropertyValue('--tip-x')).toBe('0px');
  });

  it('drops a pending open when the pointer leaves first', () => {
    const { bar, tip, outside } = setup();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(200);
    pointer('pointerout', bar, { relatedTarget: outside });
    vi.advanceTimersByTime(400);
    expect(isPopoverOpen(tip)).toBe(false);
  });

  it('closes after the delay once the pointer leaves mark and tip', () => {
    const { bar, tip, outside } = setup();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    pointer('pointerout', bar, { relatedTarget: outside });
    vi.advanceTimersByTime(149);
    expect(isPopoverOpen(tip)).toBe(true);
    vi.advanceTimersByTime(1);
    expect(isPopoverOpen(tip)).toBe(false);
  });

  it('stays open while the pointer travels into the tip', () => {
    const { bar, tip, outside } = setup();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    pointer('pointerout', bar, { relatedTarget: outside });
    vi.advanceTimersByTime(100);
    pointer('pointerover', tip);
    vi.advanceTimersByTime(1000);
    expect(isPopoverOpen(tip)).toBe(true);
    pointer('pointerout', tip, { relatedTarget: outside });
    vi.advanceTimersByTime(150);
    expect(isPopoverOpen(tip)).toBe(false);
  });

  it('moves between child shapes of a mark without closing', () => {
    const { iron, bar, tip } = setup();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    pointer('pointerout', bar, { relatedTarget: iron });
    pointer('pointerover', iron);
    vi.advanceTimersByTime(1000);
    expect(isPopoverOpen(tip)).toBe(true);
  });

  it('switches to the next mark at once while a tip shows', () => {
    const { bar, tin, tip } = setup();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    pointer('pointerout', bar, { relatedTarget: tin });
    pointer('pointerover', tin);
    expect(isPopoverOpen(tip)).toBe(true);
    expect(tip.textContent).toBe('Tin');
    expect(tip.querySelector('[data-part="heading"]')).toBeNull();
    vi.advanceTimersByTime(1000);
    expect(isPopoverOpen(tip)).toBe(true);
  });

  it('ignores touch hovers', () => {
    const { bar, tip } = setup();
    pointer('pointerover', bar, { pointerType: 'touch' });
    vi.advanceTimersByTime(1000);
    expect(isPopoverOpen(tip)).toBe(false);
  });

  it('closes on a scroll outside the tip, not inside it', () => {
    const { bar, tip } = setup();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    tip.dispatchEvent(new Event('scroll'));
    expect(isPopoverOpen(tip)).toBe(true);
    document.dispatchEvent(new Event('scroll'));
    expect(isPopoverOpen(tip)).toBe(false);
  });

  it('closes on a scroller that holds the mark, not one elsewhere', () => {
    const { bar, tip, outside } = setup();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    outside.dispatchEvent(new Event('scroll'));
    expect(isPopoverOpen(tip)).toBe(true);
    document.body.dispatchEvent(new Event('scroll'));
    expect(isPopoverOpen(tip)).toBe(false);
  });

  it('closes once its mark has left the document', () => {
    const { iron, bar, tip, outside } = setup();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    iron.remove();
    pointer('pointerover', outside);
    expect(isPopoverOpen(tip)).toBe(false);
  });

  it('does not open for a mark that left while it waited', () => {
    const { iron, bar, tip } = setup();
    pointer('pointerover', bar);
    iron.remove();
    vi.advanceTimersByTime(400);
    expect(isPopoverOpen(tip)).toBe(false);
  });

  it('closes on resize', () => {
    const { bar, tip } = setup();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    window.dispatchEvent(new Event('resize'));
    expect(isPopoverOpen(tip)).toBe(false);
  });
});

describe('TipDelegate rich tips', () => {
  it('shows the named element itself, and the shared tip in its place', () => {
    const { band, bar, rich, tip } = setup();
    const content = rich.firstChild;
    pointer('pointerover', band);
    vi.advanceTimersByTime(400);
    expect(isPopoverOpen(rich)).toBe(true);
    expect(isPopoverOpen(tip)).toBe(false);
    expect(rich.firstChild).toBe(content);
    expect(rich.getAttribute('data-placement')).toBe('top');
    pointer('pointerover', bar);
    expect(isPopoverOpen(rich)).toBe(false);
    expect(isPopoverOpen(tip)).toBe(true);
  });

  it('shows nothing for a mark whose tip is missing or empty', () => {
    const { band, rich, tin, tip } = setup();
    rich.remove();
    tin.setAttribute('aria-description', '');
    pointer('pointerover', band);
    vi.advanceTimersByTime(400);
    pointer('pointerover', tin);
    vi.advanceTimersByTime(400);
    expect(isPopoverOpen(tip)).toBe(false);
  });
});

describe('TipDelegate in the hint tree', () => {
  it('keeps a hover card that holds the mark from closing while it shows', () => {
    const { bar, iron, tip, outside } = setup();
    const card = attrs(document.createElement('div'), { id: 'card' });
    card.append(iron.closest('svg') as Element);
    document.body.append(card);
    const node = new HintNode();
    const close = vi.fn();
    const detach = node.attach({
      close,
      leaving: () => false,
      ids: () => ['card-trigger', 'card'],
    });
    node.report(true);
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    expect(node.nested()).toBe(true);
    expect(node.request(false)).toBe(false);
    expect(node.ids()).toContain('shared');
    pointer('pointerout', bar, { relatedTarget: outside });
    vi.advanceTimersByTime(150);
    expect(isPopoverOpen(tip)).toBe(false);
    expect(node.nested()).toBe(false);
    expect(close).toHaveBeenCalledOnce();
    detach();
  });
});
