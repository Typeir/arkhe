/**
 * @fileoverview Parity steps: one interaction each, built the same way for
 * both ports and run by the cases in `cases.ts`.
 *
 * @module tests/parity/steps
 * @version 1.0.0
 * @author Typeir
 * @since 0.6.0
 */

import { fireEvent, screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { tap } from '@tests/fixtures/tap';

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
export function click(name: string, role = 'button'): ParityStep {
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
export function press(keys: string): ParityStep {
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
export function hover(name: string, role = 'button'): ParityStep {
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
export function hoverLabel(name: string): ParityStep {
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
export function tapText(text: string): ParityStep {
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
export function pressOnSeparator(name: string, keys: string): ParityStep {
  return {
    label: `focus ${name} and press ${keys}`,
    run: () => {
      screen.getByRole('separator', { name }).focus();
      return userEvent.keyboard(keys);
    },
  };
}
