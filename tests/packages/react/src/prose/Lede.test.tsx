import { Lede } from '@arkhe/react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('Lede', () => {
  it('renders its children in a marked p', () => {
    render(
      <Lede>
        Old <em>roads</em>
      </Lede>,
    );
    const root = screen.getByText('roads').parentElement;
    expect(root?.tagName).toBe('P');
    expect(root).toHaveClass('arkhe');
    expect(root).toHaveAttribute('data-scope', 'lede');
    expect(root).toHaveAttribute('data-part', 'root');
    expect(root).toHaveTextContent('Old roads');
  });
});
