import { Tooltip } from '@arkhe/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';

describe('Tooltip on a server', () => {
  it('renders the trigger alone', () => {
    const { body } = render(Tooltip, {
      props: { content: 'Hint', children: textSnippet('word') },
    });
    expect(body).toContain('word');
    expect(body).not.toContain('data-part="positioner"');
    expect(body).not.toContain('Hint');
  });
});
