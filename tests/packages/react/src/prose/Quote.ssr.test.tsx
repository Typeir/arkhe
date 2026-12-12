import { Quote } from '@arkhe/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('Quote on a server', () => {
  it('renders whole from server markup', () => {
    expect(renderToStaticMarkup(<Quote>Old roads</Quote>)).toBe(
      '<blockquote class="arkhe" data-scope="quote" data-part="root">Old roads</blockquote>',
    );
  });
});
