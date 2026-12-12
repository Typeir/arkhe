import { resolve } from 'node:path';
import { compile } from 'sass';
import { describe, expect, it } from 'vitest';

const CSS = compile(resolve('packages/core/styles/arkhe.scss')).css;

function declarations(scope: string, part: string, state = ''): string {
  const anchor = `[data-${scope}-${part}])${state} {`;
  const blocks: string[] = [];
  let at = CSS.indexOf(anchor);
  while (at !== -1) {
    const open = at + anchor.length;
    blocks.push(CSS.slice(open, CSS.indexOf('}', open)));
    at = CSS.indexOf(anchor, open);
  }
  return blocks.join('\n');
}

function token(name: string): number {
  const match = new RegExp(`${name}:\\s*(\\d+)`).exec(CSS);
  return Number(match?.[1]);
}

describe('arkhe.css', () => {
  it('stacks every floating positioner above a modal', () => {
    expect(token('--layer-floating')).toBeGreaterThan(token('--layer-modal'));
    for (const scope of [
      'popover',
      'menu',
      'combobox',
      'select',
      'tooltip',
      'hover-card',
    ]) {
      expect(declarations(scope, 'positioner'), scope).toContain(
        'z-index: var(--layer-floating)',
      );
    }
  });

  it('keeps hint positioners shown until the exit transition ends', () => {
    for (const scope of ['tooltip', 'hover-card']) {
      expect(declarations(scope, 'positioner'), scope).toMatch(
        /display: block;\s+transition: display var\(--dur-3\) allow-discrete/,
      );
      expect(declarations(scope, 'positioner', '[hidden]'), scope).toContain(
        'display: none',
      );
    }
  });

  it('dims a disabled control frame and drops its hover light', () => {
    expect(declarations('combobox', 'control', '[data-disabled]')).toMatch(
      /opacity: 0\.6;\s+cursor: not-allowed/,
    );
    expect(CSS).toContain(
      '[data-combobox-control]):hover:not([data-disabled])',
    );
    expect(declarations('combobox', 'trigger', ':disabled')).toContain(
      'cursor: not-allowed',
    );
    expect(declarations('combobox', 'input', ':disabled')).toContain(
      'cursor: not-allowed',
    );
  });

  it('frames both select scopes alike and turns each open indicator', () => {
    for (const scope of ['combobox', 'select']) {
      expect(declarations(scope, 'control'), scope).toContain('display: flex');
      expect(declarations(scope, 'content'), scope).toContain(
        'min-width: var(--reference-width)',
      );
    }
    expect(declarations('combobox', 'trigger', '[data-state=open]')).toContain(
      'rotate: 180deg',
    );
    expect(declarations('select', 'indicator', '[data-state=open]')).toContain(
      'rotate: 180deg',
    );
  });

  it('scales the button glyph per size and keeps a labelled rhombus a ghost', () => {
    for (const [size, edge] of [
      ['xs', '0.625rem'],
      ['m', '1rem'],
      ['xl', '1.5rem'],
    ]) {
      expect(declarations('button', 'root', `[data-size=${size}]`)).toContain(
        `--button-glyph: ${edge}`,
      );
    }
    expect(
      declarations(
        'button',
        'root',
        '[data-shape=rhombus]:not([data-icon-only])',
      ),
    ).toMatch(/border-color: transparent;\s+background: transparent/);
  });

  it('lights a button in its tone and keeps a plain one boxless', () => {
    expect(declarations('button', 'root', '[data-tone=danger]')).toContain(
      '--button-tone: var(--color-danger)',
    );
    expect(
      declarations('button', 'root', '[data-icon-only][data-shape=plain]'),
    ).toMatch(/border-color: transparent;\s+background: transparent/);
    expect(declarations('button', 'root', '[data-dashed]')).toContain(
      'border-style: dashed',
    );
    expect(declarations('button', 'root', '[data-icon-side=end]')).toContain(
      'flex-direction: row-reverse',
    );
  });

  it('lays out floating headers with logical properties', () => {
    expect(declarations('popover', 'header')).toMatch(
      /padding-block: var\(--space-1\);\s+padding-inline: var\(--space-3\) var\(--space-1\)/,
    );
    expect(declarations('hover-card', 'header')).toMatch(
      /padding-block: 4px;\s+padding-inline: 8px/,
    );
    const close = declarations('popover', 'close-trigger');
    expect(close).toContain('margin-inline-start: auto');
    expect(close).not.toContain('margin-left');
  });

  it('holds virtual rows at one pitch with spacers for the rows not drawn', () => {
    for (const [scope, part] of [
      ['combobox', 'content'],
      ['select', 'content'],
      ['virtual-list', 'root'],
    ] as const) {
      expect(
        declarations(scope, part, '[data-virtual]::before'),
        scope,
      ).toContain('block-size: var(--virtual-before)');
      expect(
        declarations(scope, part, '[data-virtual]::after'),
        scope,
      ).toContain('block-size: var(--virtual-after)');
      expect(declarations(scope, part, '[data-virtual] > *'), scope).toContain(
        'block-size: var(--row-pitch)',
      );
    }
    expect(declarations('virtual-list', 'root')).toContain(
      'max-block-size: var(--virtual-max, 37.5rem)',
    );
  });

  it('marks a control invalid once the user has met its constraint', () => {
    expect(CSS).toMatch(
      /:user-invalid\s*\{\s*border-color: var\(--color-error\)/,
    );
    expect(CSS).toContain(':has(input:user-invalid)');
    expect(CSS).toContain(':has(> select:user-invalid) > [data-part=control]');
  });

  it('keeps overlay scroll off the page and fits menus to the viewport', () => {
    for (const [scope, part] of [
      ['dialog', 'content'],
      ['menu', 'content'],
      ['popover', 'content'],
      ['combobox', 'content'],
      ['select', 'content'],
    ] as const) {
      expect(declarations(scope, part), scope).toContain(
        'overscroll-behavior: contain',
      );
    }
    const menu = declarations('menu', 'content');
    expect(menu).toContain('max-height: var(--available-height, none)');
    expect(menu).toContain('opacity var(--dur-1)');
  });

  it('fades without travel and slows the spinner under reduced motion', () => {
    const still = CSS.split('@media (prefers-reduced-motion: reduce)')
      .slice(1)
      .join(' ');
    expect(still).toContain('animation-duration: 6s');
    expect(still).toMatch(/translate: 0 0/);
  });

  it('paints a thin thumb on a 24px strip that needs no gutter', () => {
    expect(CSS).not.toMatch(/scrollbar-(width|color):/);
    expect(CSS).toMatch(/::-webkit-scrollbar \{\s*inline-size: 24px;/);
    expect(CSS).toMatch(
      /::-webkit-scrollbar-thumb \{\s*border: 10px solid transparent;/,
    );
  });

  it('grows small targets to 24px with an invisible after-box', () => {
    for (const [scope, part, state] of [
      ['chip', 'remove', '::after'],
      ['button', 'root', '[data-icon-only]::after'],
    ] as const) {
      expect(declarations(scope, part, state), scope).toContain(
        'inline-size: max(100%, 24px)',
      );
    }
  });

  it("caps prose measures in ch and draws a quotation's cite as its source line", () => {
    expect(declarations('lede', 'root')).toContain('max-inline-size: 72ch');
    expect(declarations('quote', 'root')).toContain('max-inline-size: 64ch');
    expect(declarations('callout', 'root')).toContain('max-inline-size: 74ch');
    expect(declarations('quote', 'root', ' cite')).toMatch(
      /display: block;[^}]*font-style: normal/,
    );
  });

  it('sets a definition list in two columns, terms as wide as the longest', () => {
    expect(declarations('definition-list', 'root')).toContain(
      'grid-template-columns: max-content 1fr',
    );
    expect(declarations('definition-list', 'root', ' dd')).toContain(
      'margin: 0',
    );
  });

  it('spreads a pager along a rule and keeps a breadcrumb small', () => {
    expect(declarations('pager', 'root')).toMatch(
      /justify-content: space-between;[^}]*border-block-start: var\(--border-width-xs\) solid var\(--color-border\)/,
    );
    expect(declarations('breadcrumb', 'root')).toContain('font-size: 0.875rem');
  });

  it('rules a callout with its tone, thin when small', () => {
    expect(declarations('callout', 'root')).toContain(
      'border-inline-start: 3px solid var(--callout-tone)',
    );
    expect(declarations('callout', 'root', '[data-tone=warning]')).toContain(
      '--callout-tone: var(--color-warning)',
    );
    expect(declarations('callout', 'root', '[data-size=s]')).toContain(
      'border-inline-start-width: var(--border-width-s)',
    );
    expect(
      declarations(
        'callout',
        'root',
        ':not([data-tone=neutral]) > [data-part=tag]',
      ),
    ).toContain('color: var(--callout-tone)');
  });

  it('writes every colour once, as a light-dark pair', () => {
    expect(CSS).toMatch(
      /:root\[data-theme=light\] \{\s*color-scheme: light;\s*\}/,
    );
    expect(CSS).toMatch(/--color-error: light-dark\(/);
    expect(CSS).not.toMatch(/rgb\(var\(--color-/);
  });

  it('draws folder panels only while shown, so find-in-page panels stay empty', () => {
    const panel =
      /\[data-look=folder\] > \[data-part=content\]:not\(\[hidden\]\) \{[^}]*background: var\(--tabs-layer\)/;
    expect(CSS).toMatch(panel);
    expect(CSS).not.toMatch(
      /\[data-look=folder\] > \[data-part=content\]\[hidden\]/,
    );
  });
});
