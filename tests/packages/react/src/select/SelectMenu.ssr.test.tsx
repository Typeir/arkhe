import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SelectMenu } from '../../../../../packages/react/src/select/SelectMenu';

const SIZES = [
  { value: 'small', label: 'Small', description: 'Fits a pocket' },
  { value: 'medium', label: 'Medium' },
];

describe('SelectMenu on a server', () => {
  it('renders the button and the hidden select, no list', () => {
    const html = renderToString(
      <SelectMenu label='Size' items={SIZES} defaultValue='small' />,
    );
    expect(html).toContain('Size');
    expect(html).toContain('<option value="small"');
    expect(html).not.toContain('data-part="positioner"');
  });
});
