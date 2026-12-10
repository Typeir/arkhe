/**
 * @fileoverview Locators and moves for the delegated tip specimen in the
 * showcase targets, shared by the tip end-to-end specs.
 *
 * @module tests/fixtures/tipMarks
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */

import type { Locator, Page } from '@playwright/test';

/**
 * Showcase targets the tip specs run on.
 *
 * @constant TARGETS
 * @type {readonly ['react', 'svelte']}
 */
export const TARGETS = ['react', 'svelte'] as const;

/**
 * A box on screen.
 *
 * @interface Box
 * @property {number} x - Left edge.
 * @property {number} y - Top edge.
 * @property {number} width - Width.
 * @property {number} height - Height.
 */
export interface Box {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/**
 * Opens a target and brings the tip specimen into view.
 *
 * @function openTips
 * @param {Page} page - Page.
 * @param {string} target - Showcase target.
 * @returns {Promise<void>} Settles once in view.
 */
export async function openTips(page: Page, target: string): Promise<void> {
  await page.goto(`targets/${target}/`);
  await page.locator('#tips').scrollIntoViewIfNeeded();
}

/**
 * The shown tip that holds `text`.
 *
 * @function tipWith
 * @param {Page} page - Page.
 * @param {string} text - Text the tip holds.
 * @returns {Locator} Tip.
 */
export function tipWith(page: Page, text: string): Locator {
  return page.getByRole('tooltip').filter({ hasText: text });
}

/**
 * A bar of the specimen chart.
 *
 * @function bar
 * @param {Page} page - Page.
 * @param {string} label - Bar name.
 * @returns {Locator} Bar mark.
 */
export function bar(page: Page, label: string): Locator {
  return page.locator(`#tips g[aria-label="${label}"]`);
}

/**
 * Box of a locator, or fails.
 *
 * @function box
 * @param {Locator} locator - Element.
 * @returns {Promise<Box>} Box.
 */
export async function box(locator: Locator): Promise<Box> {
  const found = await locator.boundingBox();
  if (!found) throw new Error('No box');
  return found;
}

/**
 * Moves the mouse to the middle of `shown` in a few steps.
 *
 * @function moveInto
 * @param {Page} page - Page.
 * @param {Box} shown - Box to enter.
 * @returns {Promise<void>} Settles once there.
 */
export async function moveInto(page: Page, shown: Box): Promise<void> {
  await page.mouse.move(shown.x + shown.width / 2, shown.y + shown.height / 2, {
    steps: 4,
  });
}

/**
 * Inserts a button before the closest `selector` around `near` and focuses
 * it, so the next Tab is keyboard focus on what follows.
 *
 * @function focusBefore
 * @param {Locator} near - Element inside the container.
 * @param {string} selector - Container to insert before.
 * @returns {Promise<void>} Settles once focused.
 */
export async function focusBefore(
  near: Locator,
  selector: string,
): Promise<void> {
  await near.evaluate((el, closest) => {
    const before = document.createElement('button');
    before.textContent = 'before';
    el.closest(closest)?.before(before);
    before.focus({ preventScroll: true });
  }, selector);
}
