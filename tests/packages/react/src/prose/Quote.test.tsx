import { Quote } from '@arkhe/react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('Quote', () => {
  it('renders its children in a marked blockquote', () => {
    render(
      <Quote>
        Old <em>roads</em>
      </Quote>,
    );
    const root = screen.getByText('roads').parentElement;
    expect(root?.tagName).toBe('BLOCKQUOTE');
    expect(root).toHaveClass('arkhe');
    expect(root).toHaveAttribute('data-scope', 'quote');
    expect(root).toHaveAttribute('data-part', 'root');
    expect(root).toHaveTextContent('Old roads');
  });
});
