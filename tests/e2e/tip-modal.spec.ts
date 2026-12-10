/**
 * @fileoverview Delegated tips inside an open modal. The modal turns
 * pointer events off on the body and hides everything outside it from
 * assistive technology, the tip layer included, so the tip is found by
 * attribute here, not by role. The pointer can still travel into the tip,
 * and Escape closes the tip before the modal.
 *
 * @module tests/e2e/tip-modal.spec
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */

import { expect, test } from '@playwright/test';
import { box, moveInto, openTips, TARGETS } from '@tests/fixtures/tipMarks';

for (const target of TARGETS) {
  test.describe(`${target} delegated tips in a modal`, () => {
    test.beforeEach(async ({ page }) => {
      await openTips(page, target);
    });

    test('the pointer can travel into the tip; Escape closes it first', async ({
      page,
    }) => {
      await page.getByRole('button', { name: 'Open stock note' }).click();
      const dialog = page.getByRole('dialog', { name: 'Stock note' });
      await expect(dialog).toBeVisible();
      await dialog.getByText('margin', { exact: true }).hover();
      const tip = page
        .locator('[role="tooltip"]')
        .filter({ hasText: 'Room left before the range ends.' });
      await expect(tip).toBeVisible();
      await moveInto(page, await box(tip));
      await page.waitForTimeout(400);
      await expect(tip).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(tip).toBeHidden();
      await expect(dialog).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
    });
  });
}
