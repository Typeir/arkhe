import { Small } from '@arkhe/react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('Small', () => {
  it('renders its children in a marked p', () => {
    render(
      <Small>
        Old <em>roads</em>
      </Small>,
    );
    const root = screen.getByText('roads').parentElement;
    expect(root?.tagName).toBe('P');
    expect(root).toHaveClass('arkhe');
    expect(root).toHaveAttribute('data-scope', 'small');
    expect(root).toHaveAttribute('data-part', 'root');
    expect(root).toHaveTextContent('Old roads');
  });
});
