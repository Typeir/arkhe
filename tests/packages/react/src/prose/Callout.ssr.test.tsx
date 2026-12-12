import { Callout } from '@arkhe/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('Callout on a server', () => {
  it('renders whole from server markup', () => {
    expect(
      renderToStaticMarkup(
        <Callout tone='accent' size='s' tag='Ruled'>
          Settled.
        </Callout>,
      ),
    ).toBe(
      '<div class="arkhe" data-scope="callout" data-part="root" role="note" data-tone="accent" data-size="s"><b data-scope="callout" data-part="tag">Ruled</b>Settled.</div>',
    );
  });
});
