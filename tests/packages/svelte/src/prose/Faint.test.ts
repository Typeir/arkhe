import { Faint } from '@arkhe/svelte';
import { render, screen } from '@testing-library/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { describe, expect, it } from 'vitest';

describe('Faint', () => {
  it('renders its children in a marked span', () => {
    render(Faint, { children: textSnippet('Old roads') });
    const root = screen.getByText('Old roads').parentElement;
    expect(root?.tagName).toBe('SPAN');
    expect(root).toHaveClass('arkhe');
    expect(root).toHaveAttribute('data-scope', 'faint');
    expect(root).toHaveAttribute('data-part', 'root');
  });
});
