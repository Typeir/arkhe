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
import { tap } from '@tests/fixtures/tap';
import { typeNumber } from '@tests/fixtures/typeNumber';
import type { Tolerance } from './normalize';

/**
 * One interaction, run identically on both ports.
 *
 * @interface ParityStep
 * @property {string} label - What the step does.
 * @property {() => Promise<unknown>} run - Performs it.
 */
export interface ParityStep {
  readonly label: string;
  readonly run: () => Promise<unknown>;
}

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
 * Sets an input's text one character at a time through `input` events,
 * which both frameworks read the same way.
 *
 * @function enterText
 * @param {HTMLElement} input - Text input.
 * @param {string} text - Text to enter.
 * @returns {void}
 */
export function enterText(input: HTMLElement, text: string): void {
  for (let end = 1; end <= text.length; end += 1) {
    fireEvent.input(input, { target: { value: text.slice(0, end) } });
  }
}

/**
 * Step: click the element with `role` and accessible `name`.
 *
 * @function click
 * @param {string} name - Accessible name.
 * @param {string} [role] - ARIA role. Defaults to `button`.
 * @returns {ParityStep} Step.
 */
function click(name: string, role = 'button'): ParityStep {
  return {
    label: `click ${name}`,
    run: () => userEvent.click(screen.getByRole(role, { name })),
  };
}

/**
 * Step: press keys, in user-event notation.
 *
 * @function press
 * @param {string} keys - Keys, e.g. `{Escape}`.
 * @returns {ParityStep} Step.
 */
function press(keys: string): ParityStep {
  return { label: `press ${keys}`, run: () => userEvent.keyboard(keys) };
}

/**
 * Step: hover the element with `role` and accessible `name`.
 *
 * @function hover
 * @param {string} name - Accessible name.
 * @param {string} [role] - ARIA role. Defaults to `button`.
 * @returns {ParityStep} Step.
 */
function hover(name: string, role = 'button'): ParityStep {
  return {
    label: `hover ${name}`,
    run: () => userEvent.hover(screen.getByRole(role, { name })),
  };
}

/**
 * Step: hover the element labelled `name`, such as an SVG mark.
 *
 * @function hoverLabel
 * @param {string} name - Accessible label.
 * @returns {ParityStep} Step.
 */
function hoverLabel(name: string): ParityStep {
  return {
    label: `hover ${name}`,
    run: () => userEvent.hover(screen.getByLabelText(name)),
  };
}

/**
 * Step: tap, with a finger, the element whose own text is `text`.
 *
 * @function tapText
 * @param {string} text - Text of the element.
 * @returns {ParityStep} Step.
 */
function tapText(text: string): ParityStep {
  return { label: `tap ${text}`, run: () => tap(screen.getByText(text)) };
}

/**
 * Step: focus focuses the separator named `name` and presses `keys`.
 *
 * @function pressOnSeparator
 * @param {string} name - Accessible name of the separator.
 * @param {string} keys - Keys, e.g. `{ArrowRight}`.
 * @returns {ParityStep} Step.
 */
function pressOnSeparator(name: string, keys: string): ParityStep {
  return {
    label: `focus ${name} and press ${keys}`,
    run: () => {
      screen.getByRole('separator', { name }).focus();
      return userEvent.keyboard(keys);
    },
  };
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
