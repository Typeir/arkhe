/**
 * @fileoverview React specimen section for running text: a breadcrumb, a lede, a small
 * paragraph, a faint aside, a quotation with its source, every callout a definition list and a pager.
 *
 * @module apps/showcase/src/react/ProseSection
 * @version 1.0.0
 * @author Typeir
 * @since 0.6.0
 */

import {
  Breadcrumb,
  Callout,
  DefinitionList,
  Faint,
  Lede,
  Pager,
  Quote,
  Small,
} from '@arkhe/react';
import { Fragment, type JSX } from 'react';
import {
  SPECIMEN_CALLOUTS,
  SPECIMEN_PAGER,
  SPECIMEN_PROSE,
  SPECIMEN_TERMS,
  SPECIMEN_TRAIL,
} from '../proseSpecimen';
import { SPECIMEN_SECTIONS } from '../specimen';

/**
 * Renders the running text samples.
 *
 * @component
 * @returns {JSX.Element} Section.
 */
export const ProseSection = (): JSX.Element => (
  <section className='specimen' id='prose'>
    <h2>{SPECIMEN_SECTIONS.prose}</h2>
    <div className='running'>
      <Breadcrumb label={SPECIMEN_TRAIL.label}>
        {SPECIMEN_TRAIL.links.map(([text, href]) => (
          <Fragment key={text}>
            <a href={href}>{text}</a>
            <span aria-hidden='true'>/</span>
          </Fragment>
        ))}
        <span aria-current='page'>{SPECIMEN_TRAIL.here}</span>
      </Breadcrumb>
      <Lede>{SPECIMEN_PROSE.lede}</Lede>
      <p>
        {SPECIMEN_PROSE.body} <Faint>{SPECIMEN_PROSE.faint}</Faint>
      </p>
      <Small>{SPECIMEN_PROSE.small}</Small>
      <Quote>
        {SPECIMEN_PROSE.quote}
        <cite>{SPECIMEN_PROSE.source}</cite>
      </Quote>
      {SPECIMEN_CALLOUTS.map(({ tone, size, tag, text }) => (
        <Callout key={text} tone={tone} size={size} tag={tag}>
          {text}
        </Callout>
      ))}
      <Callout tone='warning'>
        <strong>{SPECIMEN_PROSE.strong}</strong> {SPECIMEN_PROSE.flagged}
      </Callout>
      <DefinitionList>
        {SPECIMEN_TERMS.map(([term, description]) => (
          <Fragment key={term}>
            <dt>{term}</dt>
            <dd>{description}</dd>
          </Fragment>
        ))}
      </DefinitionList>
      <Pager label={SPECIMEN_PAGER.label}>
        {SPECIMEN_PAGER.links.map(([text, href]) => (
          <a key={text} href={href}>
            {text}
          </a>
        ))}
      </Pager>
    </div>
  </section>
);
