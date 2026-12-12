import { Callout } from '@arkhe/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';

describe('Callout on a server', () => {
  it('renders whole from server markup', () => {
    const { body } = render(Callout, {
      props: {
        tone: 'accent',
        size: 's',
        tag: 'Ruled',
        children: textSnippet('Settled.'),
      },
    });
    expect(body).toMatch(
      /<div class="arkhe" data-scope="callout" data-part="root" role="note" data-tone="accent" data-size="s">.*<b data-scope="callout" data-part="tag">Ruled<\/b>.*Settled\..*<\/div>/s,
    );
  });
});
