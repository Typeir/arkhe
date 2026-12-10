import { Popover } from '@arkhe/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('Popover on a server', () => {
  it('renders the trigger alone', () => {
    const html = renderToString(
      <Popover trigger='Filters' title='Filter by'>
        Body
      </Popover>,
    );
    expect(html).toContain('Filters');
    expect(html).not.toContain('data-part="positioner"');
    expect(html).not.toContain('Body');
  });
});
