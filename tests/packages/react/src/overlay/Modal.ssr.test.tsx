import { Modal } from '@arkhe/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('Modal on a server', () => {
  it.each([
    ['closed', {}],
    ['open by default', { defaultOpen: true }],
    ['held open', { open: true }],
  ])('renders the trigger alone, %s', (_, state) => {
    const html = renderToString(
      <Modal title='Rest' trigger='Open' {...state}>
        Body
      </Modal>,
    );
    expect(html).toContain('Open');
    expect(html).not.toContain('Body');
  });
});
