import { RichTip, richTipAttrs } from '@arkhe/react';
import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('RichTip', () => {
  it('renders a hidden hint popover with the tooltip role and its content', () => {
    render(
      <RichTip id='band'>
        <b>Band</b> usual range
      </RichTip>,
    );
    const tip = document.getElementById('band');
    expect(tip?.tagName).toBe('DIV');
    expect(tip).toHaveAttribute('popover', 'hint');
    expect(tip).toHaveAttribute('role', 'tooltip');
    expect(tip).toHaveClass('arkhe');
    expect(tip).toHaveAttribute('data-scope', 'hint-tip');
    expect(tip).toHaveAttribute('data-part', 'content');
    expect(tip).toHaveTextContent('Band usual range');
  });

  it('renders a span inside running text', () => {
    render(
      <p>
        A{' '}
        <RichTip id='inline' inline>
          note
        </RichTip>
      </p>,
    );
    expect(document.getElementById('inline')?.tagName).toBe('SPAN');
  });

  it('renders on the server with its content, ready to describe a mark', () => {
    const html = renderToString(<RichTip id='band'>Usual range</RichTip>);
    expect(html).toContain('popover="hint"');
    expect(html).toContain('Usual range');
  });

  it('describes the mark that names it', () => {
    render(
      <>
        <svg>
          <rect aria-label='Band' {...richTipAttrs('band')} />
        </svg>
        <RichTip id='band'>Usual range</RichTip>
      </>,
    );
    expect(screen.getByLabelText('Band')).toHaveAccessibleDescription(
      'Usual range',
    );
  });
});
