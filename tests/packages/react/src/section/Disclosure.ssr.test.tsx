import { Disclosure } from '@arkhe/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('Disclosure on a server', () => {
  it('works from server markup alone', () => {
    const html = renderToString(
      <Disclosure summary='LUT' defaultOpen>
        <p>Cube</p>
      </Disclosure>,
    );
    expect(html).toMatch(/^<details[^>]* open=""/);
    expect(html).toContain('<summary');
    expect(html).toContain('Cube');
  });
});
