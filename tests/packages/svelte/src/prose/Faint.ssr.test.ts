import { Faint } from '@arkhe/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';

describe('Faint on a server', () => {
  it('renders whole from server markup', () => {
    const { body } = render(Faint, {
      props: { children: textSnippet('Old roads') },
    });
    expect(body).toMatch(
      /<span class="arkhe" data-scope="faint" data-part="root">.*Old roads.*<\/span>/s,
    );
  });
});
