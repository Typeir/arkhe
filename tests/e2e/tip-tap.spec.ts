/**
 * @fileoverview Delegated tips on touch: a tap on a mark opens its tip and
 * it stays, a second tap or a tap outside closes it, a tap on another mark
 * moves it there, and a tap inside the tip keeps it.
 *
 * @module tests/e2e/tip-tap.spec
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */

import { expect, test } from '@playwright/test';
import { bar, openTips, TARGETS, tipWith } from '@tests/fixtures/tipMarks';

test.use({ hasTouch: true });

for (const target of TARGETS) {
  test.describe(`${target} delegated tips on touch`, () => {
    test.beforeEach(async ({ page }) => {
      await openTips(page, target);
    });

    test('a tap opens it, it stays, a tap outside closes it', async ({
      page,
    }) => {
      await bar(page, 'Iron').tap();
      const tip = tipWith(page, 'Iron');
      await expect(tip).toBeVisible();
      await page.waitForTimeout(500);
      await expect(tip).toBeVisible();
      await page.locator('#tips h2').tap();
      await expect(tip).toBeHidden();
    });

    test('a second tap on the mark closes it', async ({ page }) => {
      await bar(page, 'Iron').tap();
      const tip = tipWith(page, 'Iron');
      await expect(tip).toBeVisible();
      await bar(page, 'Iron').tap();
      await expect(tip).toBeHidden();
      await page.waitForTimeout(300);
      await expect(tip).toBeHidden();
    });

    test('a tap on another mark moves the tip there', async ({ page }) => {
      await bar(page, 'Iron').tap();
      await expect(tipWith(page, 'Iron')).toBeVisible();
      await bar(page, 'Tin').tap();
      await expect(tipWith(page, 'Tin')).toBeVisible();
      await expect(tipWith(page, 'Iron')).toHaveCount(0);
    });

    test('a tap inside the tip keeps it', async ({ page }) => {
      await bar(page, 'Iron').tap();
      const tip = tipWith(page, 'Iron');
      await expect(tip).toBeVisible();
      await tip.tap();
      await page.waitForTimeout(300);
      await expect(tip).toBeVisible();
    });

    test('a tap opens a rich tip, a tap outside closes it', async ({
      page,
    }) => {
      const rich = page.locator('#specimen-band-tip');
      await page.locator('#tips rect[aria-label="Usual range"]').tap();
      await expect(rich).toBeVisible();
      await page.locator('#tips h2').tap();
      await expect(rich).toBeHidden();
    });
  });
}
