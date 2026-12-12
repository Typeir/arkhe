import { Pager } from '@arkhe/react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('Pager', () => {
  it('is a navigation named by its label, holding the links as given', () => {
    render(
      <Pager label='Trail'>
        <a href='/a'>First</a>
        <a href='/b'>Second</a>
      </Pager>,
    );
    const root = screen.getByRole('navigation', { name: 'Trail' });
    expect(root).toHaveClass('arkhe');
    expect(root).toHaveAttribute('data-scope', 'pager');
    expect(root).toHaveAttribute('data-part', 'root');
    expect(Array.from(root.children).map((child) => child.textContent)).toEqual(
      ['First', 'Second'],
    );
  });
});
