import { DefinitionList } from '@arkhe/svelte';
import { render, screen } from '@testing-library/svelte';
import { pairSnippet } from '@tests/fixtures/svelte/snippets';
import { describe, expect, it } from 'vitest';

describe('DefinitionList', () => {
  it('renders terms and descriptions in a marked dl', () => {
    render(DefinitionList, { children: pairSnippet('Range', '30 m') });
    const list = screen.getByText('Range').closest('dl');
    expect(list).toHaveClass('arkhe');
    expect(list).toHaveAttribute('data-scope', 'definition-list');
    expect(list).toHaveAttribute('data-part', 'root');
    expect(screen.getByRole('term')).toHaveTextContent('Range');
    expect(screen.getByRole('definition')).toHaveTextContent('30 m');
  });
});
