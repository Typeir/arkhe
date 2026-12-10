import {
  RICH_TIP_ATTR,
  richTipAttrs,
  richTipElementAttrs,
  TIP_ATTR,
  TIP_TARGET,
  tipAttrs,
  tipLines,
} from '@arkhe/core';
import { describe, expect, it } from 'vitest';

describe('tipAttrs', () => {
  it('marks the target and carries the text as its description', () => {
    expect(tipAttrs('Iron\n12 units')).toEqual({
      'data-arkhe-tip': '',
      'aria-description': 'Iron\n12 units',
    });
  });

  it('names attributes the target selector finds', () => {
    expect(Object.keys(tipAttrs('x'))).toContain(TIP_ATTR);
    expect(TIP_TARGET).toContain(`[${TIP_ATTR}]`);
  });
});

describe('richTipAttrs', () => {
  it('names the rich tip and is described by it', () => {
    expect(richTipAttrs('band')).toEqual({
      'data-arkhe-tip-id': 'band',
      'aria-describedby': 'band',
    });
    expect(TIP_TARGET).toContain(`[${RICH_TIP_ATTR}]`);
  });
});

describe('richTipElementAttrs', () => {
  it('builds a hint popover with the tooltip role and the tip part', () => {
    expect(richTipElementAttrs('band')).toEqual({
      id: 'band',
      popover: 'hint',
      role: 'tooltip',
      'data-scope': 'hint-tip',
      'data-part': 'content',
    });
  });
});

describe('tipLines', () => {
  it('keeps a single line as the body', () => {
    expect(tipLines('Halves damage.')).toEqual({
      heading: '',
      body: 'Halves damage.',
    });
  });

  it('makes the first of several lines the heading', () => {
    expect(tipLines('Iron\n12 units\nup 3')).toEqual({
      heading: 'Iron',
      body: '12 units\nup 3',
    });
  });

  it('keeps an empty text empty', () => {
    expect(tipLines('')).toEqual({ heading: '', body: '' });
  });
});
