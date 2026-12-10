import type { MenuEntry } from '@arkhe/core';
import { Menu } from '@arkhe/svelte';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';

const ITEMS: readonly MenuEntry[] = [
  { value: 'rename', label: 'Rename', icon: 'check' },
  { separator: true },
  { value: 'delete', label: 'Delete', danger: true },
];

describe('Menu on a server', () => {
  it('renders the trigger alone', () => {
    const { body } = render(Menu, {
      props: { trigger: 'Actions', items: ITEMS, onSelect: () => undefined },
    });
    expect(body).toContain('Actions');
    expect(body).not.toContain('data-part="positioner"');
    expect(body).not.toContain('Rename');
  });
});
