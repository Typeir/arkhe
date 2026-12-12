import { Lede } from '@arkhe/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';

describe('Lede on a server', () => {
  it('renders whole from server markup', () => {
    const { body } = render(Lede, {
      props: { children: textSnippet('Old roads') },
    });
    expect(body).toMatch(
      /<p class="arkhe" data-scope="lede" data-part="root">.*Old roads.*<\/p>/s,
    );
  });
});
