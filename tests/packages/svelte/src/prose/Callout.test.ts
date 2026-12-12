import { Callout } from '@arkhe/svelte';
import { render, screen } from '@testing-library/svelte';
import { textSnippet } from '@tests/fixtures/svelte/snippets';
import { describe, expect, it } from 'vitest';

describe('Callout', () => {
  it('is a neutral block note without a tag when given text alone', () => {
    render(Callout, { children: textSnippet('Old roads') });
    const note = screen.getByRole('note');
    expect(note).toHaveClass('arkhe');
    expect(note).toHaveAttribute('data-scope', 'callout');
    expect(note).toHaveAttribute('data-tone', 'neutral');
    expect(note).toHaveAttribute('data-size', 'm');
    expect(note.querySelector('[data-part="tag"]')).toBeNull();
    expect(note).toHaveTextContent('Old roads');
  });

  it('puts the tag before the text, in the tone and size given', () => {
    render(Callout, {
      tone: 'warning',
      size: 's',
      tag: 'Draft',
      children: textSnippet('Not settled.'),
    });
    const note = screen.getByRole('note');
    expect(note).toHaveAttribute('data-tone', 'warning');
    expect(note).toHaveAttribute('data-size', 's');
    const tag = screen.getByText('Draft');
    expect(tag.tagName).toBe('B');
    expect(tag).toHaveAttribute('data-part', 'tag');
    expect(note.firstElementChild).toBe(tag);
    expect(note).toHaveTextContent('DraftNot settled.');
  });

  it("shows a toned note's default tag when given none", () => {
    render(Callout, { tone: 'warning', children: textSnippet('Text') });
    expect(screen.getByText('Warning')).toHaveAttribute('data-part', 'tag');
  });

  it('renders no tag for an empty one', () => {
    render(Callout, {
      tone: 'warning',
      tag: '',
      children: textSnippet('Text'),
    });
    expect(screen.getByRole('note').querySelector('b')).toBeNull();
  });
});
