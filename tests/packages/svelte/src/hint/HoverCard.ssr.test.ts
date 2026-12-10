import { HoverCard } from '@arkhe/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';

describe('HoverCard on a server', () => {
  it('renders the trigger alone', () => {
    const { body } = render(HoverCard, {
      props: {
        title: 'Charge',
        content: textSnippet('Body'),
        children: textSnippet('charge'),
      },
    });
    expect(body).toContain('charge');
    expect(body).not.toContain('data-part="positioner"');
    expect(body).not.toContain('Body');
  });
});
