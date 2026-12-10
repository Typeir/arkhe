/**
 * @fileoverview Delegated tip specimen data, shared by both ports: a small
 * bar chart whose marks carry plain tips, a band whose tip is rich, and the
 * geometry that draws them. Plain data, so a server could emit the same
 * marks with no component per mark.
 *
 * @module apps/showcase/src/tips
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */

import { richTipAttrs, type TipAttrs, tipAttrs } from '@arkhe/core';

/**
 * One bar of the specimen chart.
 *
 * @interface TipBar
 * @property {string} label - Bar name; the tip heading.
 * @property {number} value - Bar value.
 */
export interface TipBar {
  readonly label: string;
  readonly value: number;
}

/**
 * A bar as drawn, with the attributes its mark carries.
 *
 * @interface TipBarMark
 * @property {string} label - Bar name; the mark's accessible name.
 * @property {number} x - Left edge.
 * @property {number} y - Top edge.
 * @property {number} width - Width.
 * @property {number} height - Height.
 * @property {TipAttrs} tip - Plain tip attributes.
 */
export interface TipBarMark {
  readonly label: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly tip: TipAttrs;
}

/**
 * Width and height of the specimen chart, in user units.
 *
 * @constant TIP_CHART
 * @type {{ width: number, height: number }}
 */
export const TIP_CHART = { width: 240, height: 120 } as const;

/**
 * Bars of the specimen chart.
 *
 * @constant TIP_BARS
 * @type {readonly TipBar[]}
 */
export const TIP_BARS: readonly TipBar[] = [
  { label: 'Iron', value: 12 },
  { label: 'Copper', value: 7 },
  { label: 'Tin', value: 3 },
  { label: 'Silver', value: 9 },
];

/**
 * Id of the specimen's rich tip.
 *
 * @constant TIP_RICH_ID
 * @type {string}
 */
export const TIP_RICH_ID = 'specimen-band-tip';

/**
 * Attributes of the band mark, whose tip is the rich tip.
 *
 * @constant TIP_BAND
 * @type {import('@arkhe/core').RichTipAttrs}
 */
export const TIP_BAND = richTipAttrs(TIP_RICH_ID);

/**
 * Plain tip of the inline term and of the mark in the hover card.
 *
 * @constant TIP_TERM
 * @type {TipAttrs}
 */
export const TIP_TERM = tipAttrs('Spread\nHalf the usual range\neither side.');

/**
 * Plain tip of the term inside the modal.
 *
 * @constant TIP_NOTE
 * @type {TipAttrs}
 */
export const TIP_NOTE = tipAttrs('Margin\nRoom left before the range ends.');

/**
 * Tip text of one bar: its name, then its value.
 *
 * @function barTip
 * @param {TipBar} bar - Bar.
 * @returns {string} Two-line tip.
 */
export function barTip(bar: TipBar): string {
  return `${bar.label}\n${bar.value} units`;
}

/**
 * Draws the specimen bars: equal widths, heights scaled to the largest.
 *
 * @function tipBarMarks
 * @param {readonly TipBar[]} bars - Bars.
 * @returns {readonly TipBarMark[]} Marks.
 */
export function tipBarMarks(bars: readonly TipBar[]): readonly TipBarMark[] {
  const top = Math.max(1, ...bars.map((bar) => bar.value));
  const slot = TIP_CHART.width / Math.max(1, bars.length);
  return bars.map((bar, index) => {
    const height = (bar.value / top) * (TIP_CHART.height - 8);
    return {
      label: bar.label,
      x: index * slot + slot / 4,
      y: TIP_CHART.height - height,
      width: slot / 2,
      height,
      tip: tipAttrs(barTip(bar)),
    };
  });
}
