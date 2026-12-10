import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import SelectMenu from '../../../../../packages/svelte/src/select/SelectMenu.svelte';

const SIZES = [
  { value: 'small', label: 'Small', description: 'Fits a pocket' },
  { value: 'medium', label: 'Medium' },
];

describe('SelectMenu on a server', () => {
  it('renders the button and the hidden select, no list', () => {
    const { body } = render(SelectMenu, {
      props: { label: 'Size', items: SIZES, defaultValue: 'small' },
    });
    expect(body).toContain('Size');
    expect(body).toContain('<option value="small"');
    expect(body).not.toContain('data-part="positioner"');
  });
});
