import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import ComboboxField from '../../../../../packages/svelte/src/select/ComboboxField.svelte';

const SPELLS = [
  { value: 'fireball', label: 'Fireball', description: 'Level 3' },
  { value: 'frost', label: 'Frost ray', description: 'Level 1' },
];

describe('ComboboxField on a server', () => {
  it('renders the input alone', () => {
    const { body } = render(ComboboxField, {
      props: { label: 'Spell', items: SPELLS },
    });
    expect(body).toContain('Spell');
    expect(body).not.toContain('data-part="positioner"');
    expect(body).not.toContain('Fireball');
  });
});
