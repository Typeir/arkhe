import { expect, type Locator, type Page, test } from '@playwright/test';

const TARGETS = ['react', 'svelte'] as const;

async function paneOf(page: Page, bar: Locator): Promise<Locator> {
  const id = await bar.getAttribute('aria-controls');
  if (id === null) throw new Error('bar controls no pane');
  return page.locator('[id="' + id + '"]');
}

async function box(locator: Locator) {
  const found = await locator.boundingBox();
  if (!found) throw new Error('element has no box');
  return found;
}

for (const target of TARGETS) {
  test.describe(`${target} separator`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`targets/${target}/`);
    });

    test('dragging the bar resizes its pane, past the bar and to the bounds', async ({
      page,
    }) => {
      const bar = page.getByRole('separator', { name: 'Resize layers' });
      const pane = await paneOf(page, bar);
      await bar.scrollIntoViewIfNeeded();
      const at = await box(bar);
      const x = at.x + at.width / 2;
      const y = at.y + 12;
      await page.mouse.move(x, y);
      await page.mouse.down();
      await expect(bar).toHaveAttribute('data-dragging', '');
      await page.mouse.move(x + 40, y + 90, { steps: 4 });
      await expect(bar).toHaveAttribute('aria-valuenow', '260');
      expect((await box(pane)).width).toBe(260);
      await page.mouse.move(x + 900, y, { steps: 4 });
      await expect(bar).toHaveAttribute('aria-valuenow', '360');
      await page.mouse.up();
      await expect(bar).not.toHaveAttribute('data-dragging');
      await page.mouse.move(x, y);
      await expect(bar).toHaveAttribute('aria-valuenow', '360');
    });

    test('a pane after a flat bar grows as the bar moves up', async ({
      page,
    }) => {
      const bar = page.getByRole('separator', { name: 'Resize notes' });
      const pane = await paneOf(page, bar);
      await bar.scrollIntoViewIfNeeded();
      const at = await box(bar);
      await page.mouse.move(at.x + 20, at.y + at.height / 2);
      await page.mouse.down();
      await page.mouse.move(at.x + 20, at.y + at.height / 2 - 30, { steps: 3 });
      await page.mouse.up();
      await expect(bar).toHaveAttribute('aria-valuenow', '126');
      expect((await box(pane)).height).toBe(126);
    });

    test('the bar takes focus with a ring, steps by key and resets on double-click', async ({
      page,
    }) => {
      const bar = page.getByRole('separator', { name: 'Resize layers' });
      await bar.focus();
      await page.keyboard.press('ArrowRight');
      await expect(bar).toHaveAttribute('aria-valuenow', '236');
      expect(
        await bar.evaluate((element) => getComputedStyle(element).outlineStyle),
      ).toBe('solid');
      await bar.dblclick();
      await expect(bar).toHaveAttribute('aria-valuenow', '220');
    });

    test('the pointer target is at least 24px across a bar drawn thinner', async ({
      page,
    }) => {
      const bar = page.getByRole('separator', { name: 'Resize layers' });
      await bar.scrollIntoViewIfNeeded();
      const at = await box(bar);
      expect(at.width).toBeLessThan(24);
      const hit = await bar.evaluate(
        (element) => getComputedStyle(element, '::after').inlineSize,
      );
      expect(parseFloat(hit)).toBeGreaterThanOrEqual(24);
      await page.mouse.move(at.x - 6, at.y + 12);
      await page.mouse.down();
      await expect(bar).toHaveAttribute('data-dragging', '');
      await page.mouse.up();
    });

    test('a drag keeps going while the pointer is over an iframe', async ({
      page,
    }) => {
      const bar = page.getByRole('separator', { name: 'Resize layers' });
      await bar.scrollIntoViewIfNeeded();
      const at = await box(bar);
      const x = at.x + at.width / 2;
      const y = at.y + 12;
      await page.evaluate(
        ([left, top]) => {
          const frame = document.createElement('iframe');
          frame.title = 'Embedded page';
          frame.srcdoc = '<p>frame</p>';
          frame.style.cssText = `position:fixed;border:0;inline-size:400px;block-size:200px;inset-inline-start:${left}px;inset-block-start:${top}px`;
          document.body.append(frame);
        },
        [x + 20, y - 100],
      );
      await page
        .frameLocator('iframe[title="Embedded page"]')
        .locator('p')
        .waitFor();
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x + 60, y, { steps: 6 });
      await expect(bar).toHaveAttribute('aria-valuenow', '280');
      await page.mouse.up();
      await expect(bar).not.toHaveAttribute('data-dragging');
    });
  });
}
