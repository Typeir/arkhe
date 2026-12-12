import { Quote } from '@arkhe/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';

describe('Quote on a server', () => {
  it('renders whole from server markup', () => {
    const { body } = render(Quote, {
      props: { children: textSnippet('Old roads') },
    });
    expect(body).toMatch(
      /<blockquote class="arkhe" data-scope="quote" data-part="root">.*Old roads.*<\/blockquote>/s,
    );
  });
});
