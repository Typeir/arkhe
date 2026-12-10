import { Popover } from '@arkhe/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';

describe('Popover on a server', () => {
  it('renders the trigger alone', () => {
    const { body } = render(Popover, {
      props: {
        trigger: 'Filters',
        title: 'Filter by',
        children: textSnippet('Body'),
      },
    });
    expect(body).toContain('Filters');
    expect(body).not.toContain('data-part="positioner"');
    expect(body).not.toContain('Body');
  });
});
