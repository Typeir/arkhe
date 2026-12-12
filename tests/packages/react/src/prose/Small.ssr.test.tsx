import { Small } from '@arkhe/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('Small on a server', () => {
  it('renders whole from server markup', () => {
    expect(renderToStaticMarkup(<Small>Old roads</Small>)).toBe(
      '<p class="arkhe" data-scope="small" data-part="root">Old roads</p>',
    );
  });
});
