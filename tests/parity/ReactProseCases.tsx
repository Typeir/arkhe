/**
 * @fileoverview React side of the prose parity scenes: Lede, Small, Faint,
 * Quote, Callout, DefinitionList, Breadcrumb, Pager. Each must match its twin in `SvelteProseCases.svelte`.
 *
 * @module tests/parity/ReactProseCases
 * @version 1.0.0
 * @author Typeir
 * @since 0.6.0
 */

import type { ReactNode } from 'react';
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

/**
 * Prose scenes by name.
 *
 * @constant PROSE_SCENES
 * @type {Readonly<Record<string, () => ReactNode>>}
 */
export const PROSE_SCENES: Readonly<Record<string, () => ReactNode>> = {
  prose: () => (
    <>
      <Breadcrumb label='Trail'>
        <a href='/a'>Home</a>
        <span aria-hidden='true'>/</span>
        <span aria-current='page'>Here</span>
      </Breadcrumb>
      <Lede>
        Old <em>roads</em>
      </Lede>
      <Small>Fine print</Small>
      <p>
        Body <Faint>aside</Faint>
      </p>
      <Quote>
        Words<cite>Source</cite>
      </Quote>
      <Callout>Plain</Callout>
      <Callout tone='accent' size='s' tag='Ruled'>
        Settled
      </Callout>
      <Callout tone='warning' tag=''>
        <strong>Stale.</strong> Check it
      </Callout>
      <DefinitionList>
        <dt>Range</dt>
        <dd>30 m</dd>
      </DefinitionList>
      <Callout tone='accent'>Defaulted</Callout>
      <Pager label='Other pages'>
        <a href='/a'>Previous</a>
        <a href='/b'>Next</a>
      </Pager>
    </>
  ),
};
