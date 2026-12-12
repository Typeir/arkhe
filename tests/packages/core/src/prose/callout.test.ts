import {
  CALLOUT_TAGS,
  CALLOUT_TONES,
  calloutAttrs,
  calloutTag,
} from '@arkhe/core';
import { describe, expect, it } from 'vitest';

describe('calloutAttrs', () => {
  it('defaults to a neutral block note', () => {
    expect(calloutAttrs()).toEqual({
      role: 'note',
      'data-tone': 'neutral',
      'data-size': 'm',
    });
  });

  it('carries the tone and size it is given', () => {
    expect(calloutAttrs('warning', 's')).toEqual({
      role: 'note',
      'data-tone': 'warning',
      'data-size': 's',
    });
  });

  it('tags every tone but neutral when the host gives none', () => {
    expect(calloutTag('neutral')).toBe('');
    expect(calloutTag('accent')).toBe('Note');
    expect(calloutTag('warning')).toBe('Warning');
    for (const tone of CALLOUT_TONES.slice(1)) {
      expect(CALLOUT_TAGS[tone]).not.toBe('');
    }
  });

  it("shows the host's tag, and none for an empty one", () => {
    expect(calloutTag('warning', 'Draft')).toBe('Draft');
    expect(calloutTag('warning', '')).toBe('');
    expect(calloutTag('neutral', 'Aside')).toBe('Aside');
  });

  it('lists a closed set of tones, neutral first', () => {
    expect(CALLOUT_TONES).toEqual(['neutral', 'accent', 'warning']);
  });
});
