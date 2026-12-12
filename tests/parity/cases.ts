/**
 * @fileoverview Parity cases: each names a scene both ports render the same
 * way (`ReactCases.tsx`, `SvelteCases.svelte`) and the steps run on both.
 * After every step the two DOMs must match once normalised.
 *
 * @module tests/parity/cases
 * @version 1.0.0
 * @author Typeir
 * @since 0.1.0
 */

import { fireEvent, screen, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { typeNumber } from '@tests/fixtures/typeNumber';
import type { Tolerance } from './normalize';
import {
  click,
  enterText,
  hover,
  hoverLabel,
  type ParityStep,
  press,
  pressOnSeparator,
  tapText,
} from './steps';

/**
 * A scene, its steps, and the differences it accepts.
 *
 * @interface ParityCase
 * @property {string} name - Scene name, shared by both case files.
 * @property {readonly ParityStep[]} [steps] - Interactions after the first render.
 * @property {readonly Tolerance[]} [tolerances] - Accepted differences; none by default.
 */
export interface ParityCase {
  readonly name: string;
  readonly steps?: readonly ParityStep[];
  readonly tolerances?: readonly Tolerance[];
}

/**
 * Every parity case, in render order.
 *
 * @constant PARITY_CASES
 * @type {readonly ParityCase[]}
 */
export const PARITY_CASES: readonly ParityCase[] = [
  { name: 'buttons', steps: [click('Toggle')] },
  { name: 'chips' },
  { name: 'fields' },
  { name: 'icons' },
  { name: 'progress' },
  { name: 'skeleton' },
  {
    name: 'skeleton-loading',
    steps: [click('Toggle loading'), click('Toggle loading')],
  },
  { name: 'status' },
  {
    name: 'numeric',
    steps: [click('Increase Speed'), click('Decrease Speed')],
  },
  {
    name: 'numeric-controlled',
    steps: [
      click('Set 8'),
      {
        label: 'focus and type "710"',
        run: async () => {
          const input = screen.getByRole('spinbutton');
          await userEvent.click(input);
          for (const text of ['7', '71', '710']) {
            fireEvent.input(input, { target: { value: text } });
            await new Promise((resolve) => setTimeout(resolve));
          }
        },
      },
      press('{Tab}'),
    ],
  },
  {
    name: 'locale',
    steps: [
      click('Increase Nopeus'),
      {
        label: 'type "2,5" and leave',
        run: async () => {
          const input = screen.getByRole('spinbutton');
          await userEvent.clear(input);
          await typeNumber(input, '2,5', fireEvent.input);
          await userEvent.tab();
        },
      },
    ],
  },
  { name: 'tabs', steps: [click('Notes', 'tab')] },
  {
    name: 'tabs-change',
    steps: [click('Notes', 'tab'), click('Change tabs'), click('Change tabs')],
  },
  {
    name: 'duplicates',
    steps: [click('Notes', 'tab'), click('Spell', 'combobox')],
  },
  { name: 'modal', steps: [click('Open'), press('{Escape}')] },
  {
    name: 'modal-description',
    steps: [click('Open'), click('Drop description')],
  },
  { name: 'tooltip', steps: [hover('resistance')] },
  {
    name: 'tooltip-reopen',
    steps: [hover('resistance'), press('{Escape}'), tapText('resistance')],
  },
  { name: 'tooltip-inline', steps: [tapText('inner'), tapText('elsewhere')] },
  { name: 'tip', steps: [hoverLabel('Iron'), hoverLabel('Band')] },
  { name: 'hover-card', steps: [hover('charge'), click('Pin Charge')] },
  {
    name: 'hover-card-link',
    steps: [hover('charge', 'link'), press('{Escape}')],
  },
  { name: 'popover', steps: [click('Filters'), press('{Escape}')] },
  { name: 'popover-untitled', steps: [click('Sort')] },
  { name: 'menu', steps: [click('Actions'), press('{ArrowDown}')] },
  {
    name: 'select',
    steps: [click('Spell', 'combobox'), press('{ArrowDown}'), press('{Enter}')],
  },
  {
    name: 'select-empty',
    steps: [click('Spell', 'combobox'), press('{ArrowDown}'), press('{Enter}')],
  },
  { name: 'menu-icon', steps: [click('Actions'), press('{ArrowDown}')] },
  {
    name: 'select-searchable',
    steps: [
      click('Spell', 'combobox'),
      {
        label: 'type "fr"',
        run: async () => enterText(screen.getByRole('combobox'), 'fr'),
      },
      press('{Enter}'),
    ],
  },
  {
    name: 'picker',
    steps: [
      click('Spell', 'combobox'),
      {
        label: 'type "fr"',
        run: async () => enterText(screen.getByRole('combobox'), 'fr'),
      },
      press('{Enter}'),
    ],
  },
  {
    name: 'select-virtual',
    steps: [click('Rune', 'combobox'), press('{End}'), press('{Enter}')],
  },
  {
    name: 'select-virtual-searchable',
    steps: [click('Rune', 'combobox'), press('{ArrowUp}'), press('{Enter}')],
  },
  { name: 'virtual-list', steps: [] },
  {
    name: 'checkbox',
    steps: [click('Use GPU', 'checkbox'), click('Clamp', 'checkbox')],
  },
  {
    name: 'radio-group',
    steps: [
      {
        label: 'choose Imperial in Units',
        run: () =>
          userEvent.click(
            within(screen.getByRole('radiogroup', { name: 'Units' })).getByRole(
              'radio',
              { name: 'Imperial' },
            ),
          ),
      },
      press('{ArrowLeft}'),
    ],
  },
  {
    name: 'toggle-group',
    steps: [
      click('Fire'),
      press('{ArrowRight}'),
      click('Show more'),
      click('Clear'),
    ],
  },
  {
    name: 'collapsible',
    steps: [click('Lore'), click('Hidden'), click('Layer')],
  },
  {
    name: 'disclosure',
    steps: [
      {
        label: 'click LUT',
        run: () => userEvent.click(screen.getByText('LUT')),
      },
    ],
  },
  {
    name: 'accordion',
    steps: [click('Expand all'), click('Senses'), click('Expand all')],
  },
  {
    name: 'separator',
    steps: [
      pressOnSeparator('Resize layers', '{ArrowRight}'),
      press('{Shift>}{ArrowLeft}{/Shift}'),
      press('{End}'),
      press('{Enter}'),
      pressOnSeparator('Resize notes', '{ArrowDown}'),
      {
        label: 'double-click the notes bar',
        run: () =>
          userEvent.dblClick(
            screen.getByRole('separator', { name: 'Resize notes' }),
          ),
      },
    ],
  },
  { name: 'prose' },
  {
    name: 'tabs-folder',
    steps: [
      {
        label: 'open Notes in the outer folder',
        run: () =>
          userEvent.click(
            within(screen.getByRole('tablist', { name: 'Outer' })).getByRole(
              'tab',
              { name: 'Notes' },
            ),
          ),
      },
    ],
  },
];
