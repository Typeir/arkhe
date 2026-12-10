import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ComboboxField } from '../../../../../packages/react/src/select/ComboboxField';

const SPELLS = [
  { value: 'fireball', label: 'Fireball', description: 'Level 3' },
  { value: 'frost', label: 'Frost ray', description: 'Level 1' },
];

describe('ComboboxField on a server', () => {
  it('renders the input alone', () => {
    const html = renderToString(<ComboboxField label='Spell' items={SPELLS} />);
    expect(html).toContain('Spell');
    expect(html).not.toContain('data-part="positioner"');
    expect(html).not.toContain('Fireball');
  });
});
