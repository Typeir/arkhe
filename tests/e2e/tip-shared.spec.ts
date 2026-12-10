/**
 * @fileoverview Delegated tips beside Zag hints in Chromium: a delegated tip
 * and a Zag tooltip are one tooltip, whichever opens last, and a hover card
 * holding a mark stays open while the mark's tip shows, and Escape there
 * closes only the tip.
 *
 * @module tests/e2e/tip-shared.spec
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */

import { expect, type Locator, type Page, test } from '@playwright/test';
import {
  bar,
  box,
  focusBefore,
  moveInto,
  openTips,
  TARGETS,
  tipWith,
} from '@tests/fixtures/tipMarks';

/**
 * The specimen's Zag tooltip trigger.
 *
 * @function zagTrigger
 * @param {Page} page - Page.
 * @returns {Locator} Trigger.
 */
function zagTrigger(page: Page): Locator {
  return page.getByRole('button', { name: 'resistance', exact: true });
}

/**
 * The specimen's Zag tooltip.
 *
 * @function zagTip
 * @param {Page} page - Page.
 * @returns {Locator} Tooltip.
 */
function zagTip(page: Page): Locator {
  return tipWith(page, 'Halves incoming damage.');
}

for (const target of TARGETS) {
  test.describe(`${target} delegated tips beside Zag hints`, () => {
    test.beforeEach(async ({ page }) => {
      await openTips(page, target);
    });

    test('a delegated tip and a Zag tooltip are one tooltip', async ({
      page,
    }) => {
      await zagTrigger(page).scrollIntoViewIfNeeded();
      await bar(page, 'Iron').scrollIntoViewIfNeeded();
      await focusBefore(zagTrigger(page), '[data-part="root"]');
      await page.keyboard.press('Tab');
      await expect(zagTip(page)).toBeVisible();
      await bar(page, 'Iron').hover();
      await expect(zagTip(page)).toBeVisible({ timeout: 100 });
      await expect(tipWith(page, 'Iron')).toBeVisible();
      await expect(zagTip(page)).toBeHidden();
    });

    test('a Zag tooltip opening closes a delegated tip', async ({ page }) => {
      await zagTrigger(page).scrollIntoViewIfNeeded();
      await focusBefore(bar(page, 'Iron'), 'svg');
      await page.keyboard.press('Tab');
      const tip = tipWith(page, 'Iron');
      await expect(tip).toBeVisible();
      await zagTrigger(page).hover();
      await expect(tip).toBeVisible({ timeout: 100 });
      await expect(zagTip(page)).toBeVisible();
      await expect(tip).toBeHidden();
    });

    test('a hover card holding the mark stays open while its tip shows', async ({
      page,
    }) => {
      await page.getByRole('button', { name: 'chart', exact: true }).hover();
      const card = page.getByRole('dialog', { name: 'Chart' });
      await expect(card).toBeVisible();
      await card.locator('rect[aria-label="Spread"]').hover();
      const tip = tipWith(page, 'Half the usual range');
      await expect(tip).toBeVisible();
      await moveInto(page, await box(tip));
      await page.waitForTimeout(800);
      await expect(tip).toBeVisible();
      await expect(card).toBeVisible();
      await page.mouse.move(0, 0);
      await expect(tip).toBeHidden();
      await expect(card).toBeHidden();
    });

    test('Escape in a hover card closes only the tip', async ({ page }) => {
      await page.getByRole('button', { name: 'chart', exact: true }).hover();
      const card = page.getByRole('dialog', { name: 'Chart' });
      await card.locator('rect[aria-label="Spread"]').hover();
      const tip = tipWith(page, 'Half the usual range');
      await expect(tip).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(tip).toBeHidden();
      await expect(card).toBeVisible();
    });
  });
}
