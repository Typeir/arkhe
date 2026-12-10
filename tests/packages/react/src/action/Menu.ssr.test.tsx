import type { MenuEntry } from '@arkhe/core';
import { Menu } from '@arkhe/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

const ITEMS: readonly MenuEntry[] = [
  { value: 'rename', label: 'Rename', icon: 'check' },
  { separator: true },
  { value: 'delete', label: 'Delete', danger: true },
];

describe('Menu on a server', () => {
  it('renders the trigger alone', () => {
    const html = renderToString(
      <Menu trigger='Actions' items={ITEMS} onSelect={() => undefined} />,
    );
    expect(html).toContain('Actions');
    expect(html).not.toContain('data-part="positioner"');
    expect(html).not.toContain('Rename');
  });
});
