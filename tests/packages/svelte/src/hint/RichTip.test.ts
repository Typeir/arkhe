import { RichTip } from '@arkhe/svelte';
import { render, screen } from '@testing-library/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import TipChart from '@tests/fixtures/svelte/TipChart.svelte';
import { describe, expect, it } from 'vitest';

describe('RichTip', () => {
  it('renders a hidden hint popover with the tooltip role and its content', () => {
    render(RichTip, { id: 'band', children: textSnippet('Usual range') });
    const tip = document.getElementById('band');
    expect(tip?.tagName).toBe('DIV');
    expect(tip).toHaveAttribute('popover', 'hint');
    expect(tip).toHaveAttribute('role', 'tooltip');
    expect(tip).toHaveClass('arkhe');
    expect(tip).toHaveAttribute('data-scope', 'hint-tip');
    expect(tip).toHaveAttribute('data-part', 'content');
    expect(tip).toHaveTextContent('Usual range');
  });

  it('renders a span inside running text', () => {
    render(RichTip, {
      id: 'inline',
      inline: true,
      children: textSnippet('note'),
    });
    expect(document.getElementById('inline')?.tagName).toBe('SPAN');
  });

  it('describes the mark that names it', () => {
    render(TipChart);
    expect(screen.getByLabelText('Band')).toHaveAccessibleDescription(
      'Usual range',
    );
  });
});
