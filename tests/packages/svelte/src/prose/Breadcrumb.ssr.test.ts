import { Breadcrumb } from '@arkhe/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';

describe('Breadcrumb on a server', () => {
  it('renders whole from server markup', () => {
    const { body } = render(Breadcrumb, {
      props: { label: 'Trail', children: textSnippet('First') },
    });
    expect(body).toMatch(
      /<nav class="arkhe" data-scope="breadcrumb" data-part="root" aria-label="Trail">.*First.*<\/nav>/s,
    );
  });
});
