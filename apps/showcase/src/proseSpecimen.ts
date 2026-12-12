/**
 * @fileoverview Specimen data of the prose section, shared by every target.
 *
 * @module apps/showcase/src/proseSpecimen
 * @version 1.0.0
 * @author Typeir
 * @since 0.6.0
 */

import type { CalloutSize, CalloutTone } from '@arkhe/core';

/**
 * Terms and their descriptions, in order.
 *
 * @constant SPECIMEN_TERMS
 * @type {readonly (readonly [string, string])[]}
 */
export const SPECIMEN_TERMS: readonly (readonly [string, string])[] = [
  ['Measure', '72ch for a lede, 64ch for a quotation'],
  ['Corners', 'Square'],
  ['Renders', 'On a server, with no script'],
];

/**
 * Breadcrumb sample: the links of the trail, then the page it ends on.
 *
 * @constant SPECIMEN_TRAIL
 * @type {{ readonly label: string; readonly links: readonly (readonly [string, string])[]; readonly here: string }}
 */
export const SPECIMEN_TRAIL = {
  label: 'Breadcrumb',
  links: [
    ['Specimen', '#buttons'],
    ['Sections', '#sections'],
  ],
  here: 'Prose',
} as const;

/**
 * Pager sample: its name and its links, in order.
 *
 * @constant SPECIMEN_PAGER
 * @type {{ readonly label: string; readonly links: readonly (readonly [string, string])[] }}
 */
export const SPECIMEN_PAGER = {
  label: 'Other sections',
  links: [
    ['Previous: Panes', '#panes'],
    ['All sections', '#buttons'],
    ['Next: Buttons', '#buttons'],
  ],
} as const;

/**
 * One callout sample.
 *
 * @interface SpecimenCallout
 * @property {CalloutTone} tone - Colour.
 * @property {CalloutSize} size - Weight.
 * @property {string} [tag] - Label before the text.
 * @property {string} text - Note text.
 */
export interface SpecimenCallout {
  readonly tone: CalloutTone;
  readonly size: CalloutSize;
  readonly tag?: string;
  readonly text: string;
}

/**
 * Callout samples: both sizes, every tone, with and without a tag.
 *
 * @constant SPECIMEN_CALLOUTS
 * @type {readonly SpecimenCallout[]}
 */
export const SPECIMEN_CALLOUTS: readonly SpecimenCallout[] = [
  { tone: 'accent', size: 's', tag: 'Ruled', text: 'Nothing is rounded.' },
  {
    tone: 'warning',
    size: 's',
    tag: 'Draft',
    text: 'A fourth tone may follow.',
  },
  { tone: 'neutral', size: 's', text: 'An annotation with no tag.' },
  {
    tone: 'warning',
    size: 'm',
    tag: 'Flag',
    text: 'This table is out of date.',
  },
  {
    tone: 'accent',
    size: 'm',
    tag: 'Kept',
    text: 'The measure stays at 74ch.',
  },
  { tone: 'neutral', size: 'm', text: "A plain aside in the text's own size." },
];

/**
 * Running text samples, by the element that shows them.
 *
 * @constant SPECIMEN_PROSE
 * @type {Readonly<Record<'lede' | 'body' | 'faint' | 'small' | 'quote' | 'source' | 'strong' | 'flagged', string>>}
 */
export const SPECIMEN_PROSE = {
  lede: 'One markup and style contract, ported to two frameworks, for long pages of running text as much as for controls.',
  body: 'A paragraph of the host page sets the measure the prose parts sit in.',
  faint: '(an aside that steps back from the sentence)',
  small: 'A small paragraph carries a caveat or a source under the text.',
  quote: 'The details are not the details. They make the design.',
  source: 'Charles Eames',
  strong: 'Out of date.',
  flagged: 'The figures above predate the last release.',
} as const;
