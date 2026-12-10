import { HoverCard } from '@arkhe/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('HoverCard on a server', () => {
  it('renders the trigger alone', () => {
    const html = renderToString(
      <HoverCard title='Charge' content='Body'>
        charge
      </HoverCard>,
    );
    expect(html).toContain('charge');
    expect(html).not.toContain('data-part="positioner"');
    expect(html).not.toContain('Body');
  });
});
