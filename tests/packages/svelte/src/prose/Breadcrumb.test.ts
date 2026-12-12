import { Breadcrumb } from '@arkhe/svelte';
import { render, screen } from '@testing-library/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { describe, expect, it } from 'vitest';

describe('Breadcrumb', () => {
  it('is a navigation named by its label, holding its children', () => {
    render(Breadcrumb, { label: 'Trail', children: textSnippet('First') });
    const root = screen.getByRole('navigation', { name: 'Trail' });
    expect(root).toHaveClass('arkhe');
    expect(root).toHaveAttribute('data-scope', 'breadcrumb');
    expect(root).toHaveAttribute('data-part', 'root');
    expect(root).toHaveTextContent('First');
  });
});
