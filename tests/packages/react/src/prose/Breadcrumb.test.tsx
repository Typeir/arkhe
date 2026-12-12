import { Breadcrumb } from '@arkhe/react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('Breadcrumb', () => {
  it('is a navigation named by its label, holding the links as given', () => {
    render(
      <Breadcrumb label='Trail'>
        <a href='/a'>First</a>
        <a href='/b'>Second</a>
      </Breadcrumb>,
    );
    const root = screen.getByRole('navigation', { name: 'Trail' });
    expect(root).toHaveClass('arkhe');
    expect(root).toHaveAttribute('data-scope', 'breadcrumb');
    expect(root).toHaveAttribute('data-part', 'root');
    expect(Array.from(root.children).map((child) => child.textContent)).toEqual(
      ['First', 'Second'],
    );
  });
});
