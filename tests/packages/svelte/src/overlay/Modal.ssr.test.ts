import { Modal } from '@arkhe/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';

describe('Modal on a server', () => {
  it.each([
    ['closed', {}],
    ['open by default', { defaultOpen: true }],
    ['held open', { open: true }],
  ])('renders the trigger alone, %s', (_, state) => {
    const { body } = render(Modal, {
      props: {
        title: 'Rest',
        trigger: 'Open',
        children: textSnippet('Body'),
        ...state,
      },
    });
    expect(body).toContain('Open');
    expect(body).not.toContain('Body');
  });
});
