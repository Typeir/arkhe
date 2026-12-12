import { Pager } from '@arkhe/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('Pager on a server', () => {
  it('renders whole from server markup', () => {
    expect(
      renderToStaticMarkup(
        <Pager label='Trail'>
          <a href='/a'>First</a>
        </Pager>,
      ),
    ).toBe(
      '<nav class="arkhe" data-scope="pager" data-part="root" aria-label="Trail"><a href="/a">First</a></nav>',
    );
  });
});
