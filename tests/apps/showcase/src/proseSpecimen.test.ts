import { CALLOUT_TONES } from '@arkhe/core';
import { describe, expect, it } from 'vitest';
import {
  SPECIMEN_CALLOUTS,
  SPECIMEN_PAGER,
  SPECIMEN_PROSE,
  SPECIMEN_TERMS,
  SPECIMEN_TRAIL,
} from '../../../../apps/showcase/src/proseSpecimen';

describe('prose specimen data', () => {
  it('shows every tone in both sizes', () => {
    for (const size of ['s', 'm'] as const) {
      const tones = SPECIMEN_CALLOUTS.filter(
        (sample) => sample.size === size,
      ).map((sample) => sample.tone);
      expect([...tones].sort()).toEqual([...CALLOUT_TONES].sort());
    }
  });

  it('tags every toned callout, so no tone rests on colour alone', () => {
    for (const sample of SPECIMEN_CALLOUTS) {
      if (sample.tone !== 'neutral') expect(sample.tag).toBeTruthy();
    }
  });

  it('names both navigations differently and keys their links by text', () => {
    expect(SPECIMEN_TRAIL.label).not.toBe(SPECIMEN_PAGER.label);
    for (const { links } of [SPECIMEN_TRAIL, SPECIMEN_PAGER]) {
      const texts = links.map(([text]) => text);
      expect(new Set(texts).size).toBe(texts.length);
    }
  });

  it('keys terms by distinct text', () => {
    const terms = SPECIMEN_TERMS.map(([term]) => term);
    expect(new Set(terms).size).toBe(terms.length);
  });

  it('keys callouts by distinct text and leaves no sample empty', () => {
    const texts = SPECIMEN_CALLOUTS.map((sample) => sample.text);
    expect(new Set(texts).size).toBe(texts.length);
    for (const text of Object.values(SPECIMEN_PROSE)) {
      expect(text.length).toBeGreaterThan(0);
    }
  });
});
