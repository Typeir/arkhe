import { Faint } from '@arkhe/react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('Faint', () => {
  it('renders its children in a marked span', () => {
    render(
      <Faint>
        Old <em>roads</em>
      </Faint>,
    );
    const root = screen.getByText('roads').parentElement;
    expect(root?.tagName).toBe('SPAN');
    expect(root).toHaveClass('arkhe');
    expect(root).toHaveAttribute('data-scope', 'faint');
    expect(root).toHaveAttribute('data-part', 'root');
    expect(root).toHaveTextContent('Old roads');
  });
});
