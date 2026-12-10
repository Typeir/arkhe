import { Disclosure } from '@arkhe/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';

describe('Disclosure on a server', () => {
  it('works from server markup alone', () => {
    const { body } = render(Disclosure, {
      props: {
        summary: 'LUT',
        defaultOpen: true,
        children: textSnippet('Cube'),
      },
    });
    expect(body).toMatch(/<details[^>]* open(="")?[ >]/);
    expect(body).toContain('<summary');
    expect(body).toContain('Cube');
  });
});
