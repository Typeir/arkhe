import { Lede } from '@arkhe/svelte';
import { render, screen } from '@testing-library/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { describe, expect, it } from 'vitest';

describe('Lede', () => {
  it('renders its children in a marked p', () => {
    render(Lede, { children: textSnippet('Old roads') });
    const root = screen.getByText('Old roads').parentElement;
    expect(root?.tagName).toBe('P');
    expect(root).toHaveClass('arkhe');
    expect(root).toHaveAttribute('data-scope', 'lede');
    expect(root).toHaveAttribute('data-part', 'root');
  });
});
