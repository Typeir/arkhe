import { Faint } from '@arkhe/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('Faint on a server', () => {
  it('renders whole from server markup', () => {
    expect(renderToStaticMarkup(<Faint>Old roads</Faint>)).toBe(
      '<span class="arkhe" data-scope="faint" data-part="root">Old roads</span>',
    );
  });
});
