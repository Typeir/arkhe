/**
 * @fileoverview Delegated tips in Chromium: SVG marks with no component of
 * their own get the tooltip's behaviour from one layer. A hover opens the
 * tip above the mark, the pointer may travel into it, Escape dismisses it
 * without moving pointer or focus, keyboard focus opens it, a rich tip is
 * the server's own element shown in place, it flips at the viewport edge,
 * and marks added later need no wiring.
 *
 * @module tests/e2e/tip.spec
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */

import { expect, test } from '@playwright/test';
import {
  bar,
  box,
  focusBefore,
  moveInto,
  openTips,
  TARGETS,
  tipWith,
} from '@tests/fixtures/tipMarks';

for (const target of TARGETS) {
  test.describe(`${target} delegated tips`, () => {
    test.beforeEach(async ({ page }) => {
      await openTips(page, target);
    });

    test('marks carry their description before any interaction', async ({
      page,
    }) => {
      await expect(bar(page, 'Iron')).toHaveAccessibleDescription(
        /Iron\s+12 units/,
      );
      await expect(
        page.locator('#tips rect[aria-label="Usual range"]'),
      ).toHaveAccessibleDescription('Usual range, with its middle marked.');
    });

    test('a hover opens the tip above the mark, heading first', async ({
      page,
    }) => {
      await bar(page, 'Iron').hover();
      const tip = tipWith(page, 'Iron');
      await expect(tip).toBeVisible();
      await expect(tip.locator('[data-part="heading"]')).toHaveText('Iron');
      await expect(tip.locator('[data-part="body"]')).toHaveText('12 units');
      const mark = await box(bar(page, 'Iron'));
      const shown = await box(tip);
      expect(shown.y + shown.height).toBeLessThanOrEqual(mark.y);
      expect(
        Math.abs(shown.x + shown.width / 2 - (mark.x + mark.width / 2)),
      ).toBeLessThan(2);
    });

    test('the pointer can travel into the tip and keep it open', async ({
      page,
    }) => {
      await bar(page, 'Iron').hover();
      const tip = tipWith(page, 'Iron');
      await expect(tip).toBeVisible();
      await moveInto(page, await box(tip));
      await page.waitForTimeout(400);
      await expect(tip).toBeVisible();
      await page.mouse.move(0, 0);
      await expect(tip).toBeHidden();
    });

    test('moving to the next bar switches the tip at once', async ({
      page,
    }) => {
      await bar(page, 'Iron').hover();
      await expect(tipWith(page, 'Iron')).toBeVisible();
      await bar(page, 'Copper').hover();
      await expect(tipWith(page, 'Copper')).toBeVisible({ timeout: 300 });
      await expect(tipWith(page, 'Iron')).toHaveCount(0);
    });

    test('Escape dismisses it; it waits for the pointer to leave', async ({
      page,
    }) => {
      await bar(page, 'Iron').hover();
      const tip = tipWith(page, 'Iron');
      await expect(tip).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(tip).toBeHidden();
      const mark = await box(bar(page, 'Iron'));
      await page.mouse.move(mark.x + mark.width / 2, mark.y + 2);
      await page.waitForTimeout(600);
      await expect(tip).toBeHidden();
      await page.mouse.move(0, 0);
      await bar(page, 'Iron').hover();
      await expect(tip).toBeVisible();
    });

    test('keyboard focus opens it; Escape closes it and keeps focus', async ({
      page,
    }) => {
      await focusBefore(bar(page, 'Iron'), 'svg');
      await page.keyboard.press('Tab');
      const tip = tipWith(page, 'Iron');
      await expect(tip).toBeVisible();
      await expect(bar(page, 'Iron')).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(tip).toBeHidden();
      await expect(bar(page, 'Iron')).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(tipWith(page, 'Copper')).toBeVisible();
    });

    test('a rich tip is the server element, shown in place', async ({
      page,
    }) => {
      const rich = page.locator('#specimen-band-tip');
      const parent = await rich.evaluate((el) => el.parentElement?.className);
      await page.locator('#tips rect[aria-label="Usual range"]').hover();
      await expect(rich).toBeVisible();
      expect(await rich.evaluate((el) => el.matches(':popover-open'))).toBe(
        true,
      );
      expect(await rich.evaluate((el) => el.parentElement?.className)).toBe(
        parent,
      );
      await expect(
        page.getByText('Usual range, with its middle marked.'),
      ).toHaveCount(1);
      await page.mouse.move(0, 0);
      await expect(rich).toBeHidden();
    });

    test('it flips below a mark at the top of the viewport', async ({
      page,
    }) => {
      await bar(page, 'Iron').evaluate((el) => {
        const svg = el.closest('svg');
        if (svg) scrollBy(0, svg.getBoundingClientRect().top - 2);
      });
      await bar(page, 'Iron').hover();
      const tip = tipWith(page, 'Iron');
      await expect(tip).toBeVisible();
      const mark = await box(bar(page, 'Iron'));
      const shown = await box(tip);
      expect(shown.y).toBeGreaterThanOrEqual(mark.y + mark.height);
      const tail = await tip.evaluate(
        (el) => getComputedStyle(el, '::before').rotate,
      );
      expect(tail).toBe('45deg');
    });

    test('marks added later need no wiring', async ({ page }) => {
      await page
        .locator('#tips svg.tip-chart')
        .first()
        .evaluate((svg) => {
          const mark = document.createElementNS(
            'http://www.w3.org/2000/svg',
            'rect',
          );
          mark.setAttribute('x', '222');
          mark.setAttribute('y', '2');
          mark.setAttribute('width', '16');
          mark.setAttribute('height', '16');
          mark.setAttribute('data-arkhe-tip', '');
          mark.setAttribute('aria-description', 'Late mark');
          mark.id = 'late';
          svg.append(mark);
        });
      await page.locator('#late').hover();
      await expect(tipWith(page, 'Late mark')).toBeVisible();
      await expect(
        tipWith(page, 'Late mark').locator('[data-part="heading"]'),
      ).toHaveCount(0);
    });
  });
}
