import { DefinitionList } from '@arkhe/svelte';
import { pairSnippet } from '@tests/fixtures/svelte/snippets';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';

describe('DefinitionList on a server', () => {
  it('renders whole from server markup', () => {
    const { body } = render(DefinitionList, {
      props: { children: pairSnippet('Range', '30 m') },
    });
    expect(body).toMatch(
      /<dl class="arkhe" data-scope="definition-list" data-part="root">.*<dt>Range<\/dt>.*<dd>30 m<\/dd>.*<\/dl>/s,
    );
  });
});
