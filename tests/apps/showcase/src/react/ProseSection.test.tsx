import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  SPECIMEN_CALLOUTS,
  SPECIMEN_PAGER,
  SPECIMEN_PROSE,
  SPECIMEN_TERMS,
  SPECIMEN_TRAIL,
} from '../../../../../apps/showcase/src/proseSpecimen';
import { ProseSection } from '../../../../../apps/showcase/src/react/ProseSection';

describe('React ProseSection', () => {
  it('shows the running text parts around a host paragraph', () => {
    render(<ProseSection />);
    const lede = screen.getByText(SPECIMEN_PROSE.lede);
    expect(lede).toHaveAttribute('data-scope', 'lede');
    expect(screen.getByText(SPECIMEN_PROSE.faint).closest('p')).not.toBeNull();
    expect(screen.getByText(SPECIMEN_PROSE.small).tagName).toBe('P');
    const source = screen.getByText(SPECIMEN_PROSE.source);
    expect(source.tagName).toBe('CITE');
    expect(source.closest('blockquote')).toHaveAttribute('data-scope', 'quote');
  });

  it('shows every callout sample, then a flagged one with strong text', () => {
    render(<ProseSection />);
    const notes = screen.getAllByRole('note');
    expect(notes).toHaveLength(SPECIMEN_CALLOUTS.length + 1);
    SPECIMEN_CALLOUTS.forEach(({ tone, size, tag, text }, index) => {
      const note = notes[index];
      expect(note).toHaveAttribute('data-tone', tone);
      expect(note).toHaveAttribute('data-size', size);
      expect(note).toHaveTextContent(`${tag ?? ''}${text}`);
    });
    expect(screen.getByText(SPECIMEN_PROSE.strong).tagName).toBe('STRONG');
  });

  it('lists every term beside its description', () => {
    render(<ProseSection />);
    const terms = screen.getAllByRole('term');
    const descriptions = screen.getAllByRole('definition');
    expect(terms).toHaveLength(SPECIMEN_TERMS.length);
    SPECIMEN_TERMS.forEach(([term, description], index) => {
      expect(terms[index]).toHaveTextContent(term);
      expect(descriptions[index]).toHaveTextContent(description);
    });
    expect(terms[0]?.parentElement).toHaveAttribute(
      'data-scope',
      'definition-list',
    );
  });

  it('names the breadcrumb and marks the page it ends on', () => {
    render(<ProseSection />);
    const trail = screen.getByRole('navigation', {
      name: SPECIMEN_TRAIL.label,
    });
    expect(trail).toHaveAttribute('data-scope', 'breadcrumb');
    for (const [text, href] of SPECIMEN_TRAIL.links) {
      expect(within(trail).getByRole('link', { name: text })).toHaveAttribute(
        'href',
        href,
      );
    }
    expect(within(trail).getByText(SPECIMEN_TRAIL.here)).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(trail).toHaveTextContent('Specimen/Sections/Prose');
  });

  it('names the pager and keeps its links in order', () => {
    render(<ProseSection />);
    const pager = screen.getByRole('navigation', {
      name: SPECIMEN_PAGER.label,
    });
    expect(pager).toHaveAttribute('data-scope', 'pager');
    expect(
      within(pager)
        .getAllByRole('link')
        .map((link) => link.textContent?.trim()),
    ).toEqual(SPECIMEN_PAGER.links.map(([text]) => text));
  });

  it('tags the flagged callout with its tone by default', () => {
    render(<ProseSection />);
    const flagged = screen.getByText(SPECIMEN_PROSE.strong).closest('div');
    expect(flagged?.firstElementChild).toHaveTextContent('Warning');
  });
});
