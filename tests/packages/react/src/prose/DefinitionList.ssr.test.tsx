import { DefinitionList } from '@arkhe/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('DefinitionList on a server', () => {
  it('renders whole from server markup', () => {
    expect(
      renderToStaticMarkup(
        <DefinitionList>
          <dt>Range</dt>
          <dd>30 m</dd>
        </DefinitionList>,
      ),
    ).toBe(
      '<dl class="arkhe" data-scope="definition-list" data-part="root"><dt>Range</dt><dd>30 m</dd></dl>',
    );
  });
});
