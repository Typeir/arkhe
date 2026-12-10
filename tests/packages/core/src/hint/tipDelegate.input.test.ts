// @vitest-environment jsdom
import { claimTooltipLane, TipDelegate } from '@arkhe/core';
import { isPopoverOpen } from '@tests/fixtures/popover';
import {
  attrs,
  escape,
  focus,
  pointer,
  tapOn,
  useTipPage,
} from '@tests/fixtures/tipPage';
import { describe, expect, it, vi } from 'vitest';

const setup = useTipPage();

describe('TipDelegate dismissal', () => {
  it('closes on Escape once the key has passed, and cancels it', async () => {
    const { bar, tip } = setup();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    const key = escape();
    expect(key.defaultPrevented).toBe(true);
    expect(isPopoverOpen(tip)).toBe(true);
    await Promise.resolve();
    expect(isPopoverOpen(tip)).toBe(false);
  });

  it('leaves Escape alone while no tip shows', () => {
    setup();
    expect(escape().defaultPrevented).toBe(false);
  });

  it('keeps a dismissed mark quiet until the pointer leaves it', async () => {
    const { iron, bar, tip, outside } = setup();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    escape();
    await Promise.resolve();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(1000);
    expect(isPopoverOpen(tip)).toBe(false);
    pointer('pointerout', iron, { relatedTarget: outside });
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    expect(isPopoverOpen(tip)).toBe(true);
  });

  it('forgets a tip the browser closed, and mutes its mark', () => {
    const { bar, tip } = setup();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    tip.hidePopover();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(1000);
    expect(isPopoverOpen(tip)).toBe(false);
  });

  it('closes when the lane goes to another tooltip, and takes it back', () => {
    const { bar, tip } = setup();
    const other = vi.fn();
    const release = claimTooltipLane(other);
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    expect(other).toHaveBeenCalledOnce();
    claimTooltipLane(vi.fn())();
    expect(isPopoverOpen(tip)).toBe(false);
    release();
  });

  it('stops listening and closes on detach', () => {
    const { bar, tip, stop } = setup();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    stop();
    expect(isPopoverOpen(tip)).toBe(false);
    pointer('pointerover', bar);
    vi.advanceTimersByTime(1000);
    expect(isPopoverOpen(tip)).toBe(false);
  });
});

describe('TipDelegate beside another on the same root', () => {
  it('waits while the first serves, then serves once it has stopped', () => {
    const { bar, tip, anchor, outside, stop } = setup();
    const second = attrs(document.createElement('div'), {
      id: 'second',
      popover: 'hint',
    });
    document.body.append(second);
    const stopSecond = new TipDelegate({
      getRootNode: () => document,
      tip: () => second,
      anchor: () => anchor,
      placement: 'top',
      openDelay: 400,
      closeDelay: 150,
    }).attach();
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    expect(isPopoverOpen(tip)).toBe(true);
    expect(isPopoverOpen(second)).toBe(false);
    stop();
    pointer('pointerout', bar, { relatedTarget: outside });
    pointer('pointerover', bar);
    vi.advanceTimersByTime(400);
    expect(isPopoverOpen(tip)).toBe(false);
    expect(isPopoverOpen(second)).toBe(true);
    stopSecond();
    expect(isPopoverOpen(second)).toBe(false);
  });
});

describe('TipDelegate on focus', () => {
  it('opens at once on keyboard focus and closes when focus leaves', () => {
    const { iron, tip, outside } = setup();
    vi.spyOn(iron, 'matches').mockReturnValue(true);
    focus('focusin', iron);
    expect(isPopoverOpen(tip)).toBe(true);
    focus('focusout', iron, outside);
    expect(isPopoverOpen(tip)).toBe(false);
  });

  it('ignores focus that is not keyboard focus', () => {
    const { iron, tip } = setup();
    vi.spyOn(iron, 'matches').mockReturnValue(false);
    focus('focusin', iron);
    expect(isPopoverOpen(tip)).toBe(false);
  });

  it('stays while focus holds it after the pointer leaves', () => {
    const { iron, bar, tip, outside } = setup();
    vi.spyOn(iron, 'matches').mockReturnValue(true);
    focus('focusin', iron);
    pointer('pointerover', bar);
    pointer('pointerout', bar, { relatedTarget: outside });
    vi.advanceTimersByTime(1000);
    expect(isPopoverOpen(tip)).toBe(true);
  });

  it('opens again on focus once focus left a dismissed mark', async () => {
    const { iron, tip, outside } = setup();
    vi.spyOn(iron, 'matches').mockReturnValue(true);
    focus('focusin', iron);
    escape();
    await Promise.resolve();
    focus('focusin', iron);
    expect(isPopoverOpen(tip)).toBe(false);
    focus('focusout', iron, outside);
    focus('focusin', iron);
    expect(isPopoverOpen(tip)).toBe(true);
  });
});

describe('TipDelegate on touch', () => {
  it('opens on a tap and closes on a second tap', () => {
    const { bar, tip } = setup();
    tapOn(bar);
    expect(isPopoverOpen(tip)).toBe(true);
    vi.advanceTimersByTime(1000);
    expect(isPopoverOpen(tip)).toBe(true);
    tapOn(bar);
    expect(isPopoverOpen(tip)).toBe(false);
  });

  it('closes on a tap outside and moves to another tapped mark', () => {
    const { bar, tin, tip, outside } = setup();
    tapOn(bar);
    tapOn(tin);
    expect(tip.textContent).toBe('Tin');
    pointer('pointerdown', outside, { pointerType: 'touch' });
    expect(isPopoverOpen(tip)).toBe(false);
  });

  it('keeps the tip on a tap inside it', () => {
    const { bar, tip } = setup();
    tapOn(bar);
    tapOn(tip);
    expect(isPopoverOpen(tip)).toBe(true);
  });

  it('leaves mouse clicks to the platform', () => {
    const { bar, tip } = setup();
    pointer('pointerdown', bar);
    pointer('click', bar);
    expect(isPopoverOpen(tip)).toBe(false);
  });
});
