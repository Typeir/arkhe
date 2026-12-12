import { Lede } from '@arkhe/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('Lede on a server', () => {
  it('renders whole from server markup', () => {
    expect(renderToStaticMarkup(<Lede>Old roads</Lede>)).toBe(
      '<p class="arkhe" data-scope="lede" data-part="root">Old roads</p>',
    );
  });
});
