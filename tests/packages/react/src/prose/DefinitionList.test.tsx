import { DefinitionList } from '@arkhe/react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('DefinitionList', () => {
  it('renders terms and descriptions in a marked dl', () => {
    render(
      <DefinitionList>
        <dt>Range</dt>
        <dd>30 m</dd>
      </DefinitionList>,
    );
    const list = screen.getByText('Range').parentElement;
    expect(list?.tagName).toBe('DL');
    expect(list).toHaveClass('arkhe');
    expect(list).toHaveAttribute('data-scope', 'definition-list');
    expect(list).toHaveAttribute('data-part', 'root');
    expect(screen.getByRole('term')).toHaveTextContent('Range');
    expect(screen.getByRole('definition')).toHaveTextContent('30 m');
  });
});
