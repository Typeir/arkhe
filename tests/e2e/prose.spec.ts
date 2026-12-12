import { expect, type Locator, type Page, test } from '@playwright/test';

const TARGETS = ['react', 'svelte'] as const;

const THEMES = ['dark', 'light'] as const;

async function styleOf(locator: Locator, properties: readonly string[]) {
  return locator.evaluate((element, names) => {
    const style = getComputedStyle(element);
    return Object.fromEntries(
      names.map((name) => [name, style.getPropertyValue(name)]),
    );
  }, properties);
}

async function contrast(locator: Locator): Promise<number> {
  return locator.evaluate((element) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('no 2d context');
    const luminance = (color: string): number => {
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
      const [r, g, b] = Array.from(context.getImageData(0, 0, 1, 1).data)
        .slice(0, 3)
        .map((channel) => {
          const unit = channel / 255;
          return unit <= 0.04045
            ? unit / 12.92
            : ((unit + 0.055) / 1.055) ** 2.4;
        });
      return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0);
    };
    const text = luminance(getComputedStyle(element).color);
    const ground = luminance(getComputedStyle(document.body).backgroundColor);
    return (Math.max(text, ground) + 0.05) / (Math.min(text, ground) + 0.05);
  });
}

async function setTheme(page: Page, theme: (typeof THEMES)[number]) {
  await page.evaluate((name) => {
    if (name === 'light') document.documentElement.dataset['theme'] = 'light';
    else delete document.documentElement.dataset['theme'];
  }, theme);
}

for (const target of TARGETS) {
  test.describe(`${target} prose`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`targets/${target}/`);
    });

    test('the lede is larger than the text and the small parts smaller', async ({
      page,
    }) => {
      const section = page.locator('#prose');
      const size = async (selector: string) =>
        Number.parseFloat(
          (await styleOf(section.locator(selector).first(), ['font-size']))[
            'font-size'
          ] ?? '',
        );
      const body = await size('.running > p:not([data-scope])');
      expect(await size('[data-scope="lede"]')).toBeGreaterThan(body);
      expect(await size('[data-scope="small"]')).toBeLessThan(body);
      expect(await size('[data-scope="faint"]')).toBeLessThan(body);
    });

    test('a quotation is ruled, italic, and draws its cite as an upright line', async ({
      page,
    }) => {
      const quote = page.locator('#prose [data-scope="quote"]');
      expect(
        await styleOf(quote, [
          'border-inline-start-width',
          'font-style',
          'border-start-start-radius',
        ]),
      ).toEqual({
        'border-inline-start-width': '3px',
        'font-style': 'italic',
        'border-start-start-radius': '0px',
      });
      expect(
        await styleOf(quote.locator('cite'), ['display', 'font-style']),
      ).toEqual({ display: 'block', 'font-style': 'normal' });
    });

    test('a small callout has a thin rule and small text; a block note a thick one', async ({
      page,
    }) => {
      const notes = page.locator('#prose').getByRole('note');
      const small = notes.filter({ hasText: 'Nothing is rounded.' });
      const block = notes.filter({ hasText: 'This table is out of date.' });
      const width = async (note: Locator) =>
        (await styleOf(note, ['border-inline-start-width']))[
          'border-inline-start-width'
        ];
      expect(await width(small)).toBe('2px');
      expect(await width(block)).toBe('3px');
      const font = async (note: Locator) =>
        Number.parseFloat(
          (await styleOf(note, ['font-size']))['font-size'] ?? '',
        );
      expect(await font(small)).toBeLessThan(await font(block));
    });

    test('a toned callout colours its rule, its tag and its strong text alike', async ({
      page,
    }) => {
      const notes = page.locator('#prose').getByRole('note');
      const draft = notes.filter({ hasText: 'A fourth tone may follow.' });
      const rule = (await styleOf(draft, ['border-inline-start-color']))[
        'border-inline-start-color'
      ];
      expect((await styleOf(draft.locator('b'), ['color']))['color']).toBe(
        rule,
      );
      const plain = notes.filter({ hasText: 'An annotation with no tag.' });
      expect(
        (await styleOf(plain, ['border-inline-start-color']))[
          'border-inline-start-color'
        ],
      ).not.toBe(rule);
      const flagged = notes.filter({ hasText: 'Out of date.' });
      expect(
        (await styleOf(flagged.locator('strong'), ['color']))['color'],
      ).toBe(rule);
    });

    for (const theme of THEMES) {
      test(`every prose text holds 4.5:1 on the page in the ${theme} theme`, async ({
        page,
      }) => {
        await setTheme(page, theme);
        const section = page.locator('#prose');
        const texts = section.locator(
          '[data-scope="lede"], [data-scope="small"], [data-scope="faint"], [data-scope="quote"], [data-scope="quote"] cite, [data-scope="callout"], [data-scope="callout"] b, [data-scope="callout"] strong',
        );
        const count = await texts.count();
        expect(count).toBeGreaterThan(12);
        for (let index = 0; index < count; index += 1) {
          const text = texts.nth(index);
          expect(
            await contrast(text),
            await text.evaluate((element) => element.outerHTML.slice(0, 120)),
          ).toBeGreaterThanOrEqual(4.5);
        }
      });
    }
  });
}
