import { Breadcrumb } from '@arkhe/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('Breadcrumb on a server', () => {
  it('renders whole from server markup', () => {
    expect(
      renderToStaticMarkup(
        <Breadcrumb label='Trail'>
          <a href='/a'>First</a>
        </Breadcrumb>,
      ),
    ).toBe(
      '<nav class="arkhe" data-scope="breadcrumb" data-part="root" aria-label="Trail"><a href="/a">First</a></nav>',
    );
  });
});
