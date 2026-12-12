import { Small } from '@arkhe/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';

describe('Small on a server', () => {
  it('renders whole from server markup', () => {
    const { body } = render(Small, {
      props: { children: textSnippet('Old roads') },
    });
    expect(body).toMatch(
      /<p class="arkhe" data-scope="small" data-part="root">.*Old roads.*<\/p>/s,
    );
  });
});
