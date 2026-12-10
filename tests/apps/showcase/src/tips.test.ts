import { describe, expect, it } from 'vitest';
import {
  barTip,
  TIP_BAND,
  TIP_BARS,
  TIP_CHART,
  TIP_NOTE,
  TIP_RICH_ID,
  TIP_TERM,
  tipBarMarks,
} from '../../../../apps/showcase/src/tips';

describe('tip specimen data', () => {
  it('names a bar first, then its value', () => {
    expect(barTip({ label: 'Iron', value: 12 })).toBe('Iron\n12 units');
  });

  it('points the band at the rich tip and keeps the term plain', () => {
    expect(TIP_BAND).toEqual({
      'data-arkhe-tip-id': TIP_RICH_ID,
      'aria-describedby': TIP_RICH_ID,
    });
    expect(TIP_TERM['data-arkhe-tip']).toBe('');
    expect(TIP_TERM['aria-description']).toContain('Spread\n');
    expect(TIP_NOTE['aria-description']).toContain('Margin\n');
  });
});

describe('tipBarMarks', () => {
  it('draws one mark per bar, the largest reaching near the top', () => {
    const marks = tipBarMarks(TIP_BARS);
    expect(marks.map((mark) => mark.label)).toEqual(
      TIP_BARS.map((bar) => bar.label),
    );
    const tallest = Math.max(...marks.map((mark) => mark.height));
    expect(tallest).toBe(TIP_CHART.height - 8);
    for (const mark of marks) {
      expect(mark.y + mark.height).toBe(TIP_CHART.height);
      expect(mark.x + mark.width).toBeLessThanOrEqual(TIP_CHART.width);
    }
  });

  it('carries each bar tip as attributes', () => {
    const [first] = tipBarMarks(TIP_BARS);
    expect(first?.tip).toEqual({
      'data-arkhe-tip': '',
      'aria-description': 'Iron\n12 units',
    });
  });

  it('draws nothing for no bars, and flat bars for zero values', () => {
    expect(tipBarMarks([])).toEqual([]);
    expect(tipBarMarks([{ label: 'None', value: 0 }])[0]?.height).toBe(0);
  });
});
