import { claimTooltipLane } from '@arkhe/core';
import { afterEach, describe, expect, it, vi } from 'vitest';

const releases: (() => void)[] = [];

function claim(close: () => void): () => void {
  const release = claimTooltipLane(close);
  releases.push(release);
  return release;
}

afterEach(() => {
  for (const release of releases.splice(0)) release();
});

describe('claimTooltipLane', () => {
  it('closes the holder when another tooltip claims the lane', () => {
    const first = vi.fn();
    const second = vi.fn();
    claim(first);
    claim(second);
    expect(first).toHaveBeenCalledTimes(1);
    expect(second).not.toHaveBeenCalled();
  });

  it('closes nothing once the holder gave the lane back', () => {
    const first = vi.fn();
    claim(first)();
    claim(vi.fn());
    expect(first).not.toHaveBeenCalled();
  });

  it('does not close a holder that claims again', () => {
    const close = vi.fn();
    claim(close);
    claim(close);
    expect(close).not.toHaveBeenCalled();
  });

  it('ignores a stale release after another claim', () => {
    const first = vi.fn();
    const second = vi.fn();
    const release = claim(first);
    claim(second);
    release();
    claim(vi.fn());
    expect(second).toHaveBeenCalledTimes(1);
  });
});
