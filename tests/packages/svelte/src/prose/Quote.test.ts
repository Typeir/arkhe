import { Quote } from '@arkhe/svelte';
import { render, screen } from '@testing-library/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { describe, expect, it } from 'vitest';

describe('Quote', () => {
  it('renders its children in a marked blockquote', () => {
    render(Quote, { children: textSnippet('Old roads') });
    const root = screen.getByText('Old roads').parentElement;
    expect(root?.tagName).toBe('BLOCKQUOTE');
    expect(root).toHaveClass('arkhe');
    expect(root).toHaveAttribute('data-scope', 'quote');
    expect(root).toHaveAttribute('data-part', 'root');
  });
});
