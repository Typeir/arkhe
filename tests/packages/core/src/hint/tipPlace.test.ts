// @vitest-environment jsdom
import { richTipAttrs, richTipElementAttrs, tipAttrs } from '@arkhe/core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  aimTail,
  coverTarget,
  fillTip,
  plainTextOf,
  richTipOf,
  sideOf,
  TAIL_INSET,
  tipTargetOf,
  within,
} from '../../../../../packages/core/src/hint/tipPlace';

const SVG = 'http://www.w3.org/2000/svg';

function attrs(element: Element, record: object): Element {
  for (const [name, value] of Object.entries(record)) {
    element.setAttribute(name, String(value));
  }
  return element;
}

function rect(x: number, y: number, width: number, height: number): DOMRect {
  return DOMRect.fromRect({ x, y, width, height });
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('tipTargetOf', () => {
  it('finds the SVG mark an event started in', () => {
    const svg = document.createElementNS(SVG, 'svg');
    const mark = attrs(document.createElementNS(SVG, 'g'), tipAttrs('Iron'));
    const bar = document.createElementNS(SVG, 'rect');
    mark.append(bar);
    svg.append(mark);
    document.body.append(svg);
    expect(tipTargetOf(bar)).toBe(mark);
  });

  it('finds a rich target and nothing outside a target', () => {
    const mark = attrs(document.createElement('span'), richTipAttrs('band'));
    document.body.append(mark);
    expect(tipTargetOf(mark)).toBe(mark);
    expect(tipTargetOf(document.body)).toBeNull();
    expect(tipTargetOf(null)).toBeNull();
    expect(tipTargetOf(window)).toBeNull();
  });
});

describe('within', () => {
  it('says whether a node is inside an element', () => {
    const outer = document.createElement('div');
    const inner = document.createElement('span');
    outer.append(inner);
    expect(within(outer, inner)).toBe(true);
    expect(within(outer, outer)).toBe(true);
    expect(within(inner, outer)).toBe(false);
    expect(within(null, inner)).toBe(false);
    expect(within(outer, null)).toBe(false);
  });
});

describe('richTipOf and plainTextOf', () => {
  it('finds the named hint popover', () => {
    const tip = attrs(
      document.createElement('div'),
      richTipElementAttrs('band'),
    );
    const mark = attrs(document.createElement('span'), richTipAttrs('band'));
    document.body.append(tip, mark);
    expect(richTipOf(document, mark)).toBe(tip);
    expect(plainTextOf(mark)).toBe('');
  });

  it('refuses a named element that is no hint popover', () => {
    const tip = attrs(document.createElement('div'), { id: 'band' });
    const mark = attrs(document.createElement('span'), richTipAttrs('band'));
    document.body.append(tip, mark);
    expect(richTipOf(document, mark)).toBeNull();
    tip.setAttribute('popover', 'auto');
    expect(richTipOf(document, mark)).toBeNull();
  });

  it('reads a plain target text from its description', () => {
    const mark = attrs(document.createElement('span'), tipAttrs('Iron\n12'));
    expect(richTipOf(document, mark)).toBeNull();
    expect(plainTextOf(mark)).toBe('Iron\n12');
    mark.removeAttribute('aria-description');
    expect(plainTextOf(mark)).toBe('');
  });
});

describe('fillTip', () => {
  it('writes a heading and a body for several lines', () => {
    const tip = document.createElement('div');
    fillTip(tip, 'Iron\n12 units\nup 3');
    const parts = [...tip.children].map((child) => [
      child.getAttribute('data-scope'),
      child.getAttribute('data-part'),
      child.textContent,
    ]);
    expect(parts).toEqual([
      ['hint-tip', 'heading', 'Iron'],
      ['hint-tip', 'body', '12 units\nup 3'],
    ]);
  });

  it('writes a body alone for one line, as text, replacing what was there', () => {
    const tip = document.createElement('div');
    tip.innerHTML = '<b>old</b>';
    fillTip(tip, '<em>not markup</em>');
    expect(tip.children).toHaveLength(1);
    expect(tip.querySelector('em')).toBeNull();
    expect(tip.textContent).toBe('<em>not markup</em>');
  });
});

describe('coverTarget', () => {
  it('gives the proxy the target box', () => {
    const anchor = document.createElement('span');
    const mark = document.createElementNS(SVG, 'rect');
    vi.spyOn(mark, 'getBoundingClientRect').mockReturnValue(
      rect(10, 20, 30, 40),
    );
    coverTarget(anchor, mark);
    expect(anchor.style.getPropertyValue('--tip-x')).toBe('10px');
    expect(anchor.style.getPropertyValue('--tip-y')).toBe('20px');
    expect(anchor.style.getPropertyValue('--tip-w')).toBe('30px');
    expect(anchor.style.getPropertyValue('--tip-h')).toBe('40px');
  });
});

describe('sideOf', () => {
  const at = rect(100, 100, 20, 20);

  it.each([
    [rect(80, 40, 60, 50), 'top'],
    [rect(80, 128, 60, 50), 'bottom'],
    [rect(20, 90, 72, 40), 'left'],
    [rect(128, 90, 72, 40), 'right'],
  ] as const)('places %o on the %s', (box, side) => {
    expect(sideOf(box, at)).toBe(side);
  });
});

describe('aimTail', () => {
  function placed(anchorBox: DOMRect, tipBox: DOMRect) {
    const tip = document.createElement('div');
    const anchor = document.createElement('span');
    vi.spyOn(anchor, 'getBoundingClientRect').mockReturnValue(anchorBox);
    vi.spyOn(tip, 'getBoundingClientRect').mockReturnValue(tipBox);
    aimTail(tip, anchor);
    return tip;
  }

  it('aims the tail at the mark centre and names the side', () => {
    const tip = placed(rect(100, 100, 20, 20), rect(60, 50, 100, 40));
    expect(tip.getAttribute('data-side')).toBe('top');
    expect(tip.style.getPropertyValue('--tip-tail-x')).toBe('50px');
  });

  it('keeps the tail clear of the corners when the tip is pushed aside', () => {
    const tip = placed(rect(0, 100, 10, 20), rect(0, 50, 100, 40));
    expect(tip.style.getPropertyValue('--tip-tail-x')).toBe(`${TAIL_INSET}px`);
    const far = placed(rect(200, 100, 10, 20), rect(100, 50, 100, 40));
    expect(far.style.getPropertyValue('--tip-tail-x')).toBe(
      `${100 - TAIL_INSET}px`,
    );
  });

  it('aims along the side edge for a tip beside the mark', () => {
    const tip = placed(rect(100, 100, 20, 20), rect(128, 80, 60, 50));
    expect(tip.getAttribute('data-side')).toBe('right');
    expect(tip.style.getPropertyValue('--tip-tail-y')).toBe('30px');
  });
});
