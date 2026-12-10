import { Tooltip } from '@arkhe/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('Tooltip on a server', () => {
  it('renders the trigger alone', () => {
    const html = renderToString(<Tooltip content='Hint'>word</Tooltip>);
    expect(html).toContain('word');
    expect(html).not.toContain('data-part="positioner"');
    expect(html).not.toContain('Hint');
  });
});
