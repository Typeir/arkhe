/**
 * @fileoverview React specimen section for delegated tips: SVG bars with
 * plain tips, a band with a rich tip, a term in running text, and a mark in
 * a hover card and a term in a modal, all served by one tip layer.
 *
 * @module apps/showcase/src/react/TipSection
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */

import type { JSX } from 'react';
import { HoverCard, Modal, RichTip, TipLayer } from '@arkhe/react';
import { SPECIMEN_SECTIONS } from '../specimen';
import {
  TIP_BAND,
  TIP_BARS,
  TIP_CHART,
  TIP_NOTE,
  TIP_RICH_ID,
  TIP_TERM,
  tipBarMarks,
} from '../tips';

/**
 * Renders the delegated tip specimen and its layer.
 *
 * @component
 * @returns {JSX.Element} Section.
 */
export const TipSection = (): JSX.Element => (
  <section className='specimen' id='tips'>
    <h2>{SPECIMEN_SECTIONS.tips}</h2>
    <div className='row'>
      <svg
        className='tip-chart'
        role='group'
        aria-label='Stock'
        viewBox={`0 0 ${TIP_CHART.width} ${TIP_CHART.height}`}
        width={TIP_CHART.width}
        height={TIP_CHART.height}>
        {tipBarMarks(TIP_BARS).map((bar) => (
          <g key={bar.label} tabIndex={0} aria-label={bar.label} {...bar.tip}>
            <rect x={bar.x} y={bar.y} width={bar.width} height={bar.height} />
          </g>
        ))}
      </svg>
      <svg
        className='tip-band'
        role='group'
        aria-label='Range'
        width={120}
        height={24}>
        <rect
          x={10}
          y={6}
          width={100}
          height={12}
          tabIndex={0}
          aria-label='Usual range'
          {...TIP_BAND}
        />
      </svg>
      <RichTip id={TIP_RICH_ID}>
        <svg className='tip-band' width={160} height={24} aria-hidden='true'>
          <rect x={10} y={6} width={140} height={12} />
          <line x1={80} x2={80} y1={2} y2={22} />
        </svg>
        <span className='tip-line'>Usual range, with its middle marked.</span>
      </RichTip>
      <p className='prose'>
        The{' '}
        <span tabIndex={0} {...TIP_TERM}>
          spread
        </span>{' '}
        has a tip of its own, and so does the mark inside the{' '}
        <HoverCard
          title='Chart'
          content={
            <svg
              className='tip-chart'
              width={60}
              height={24}
              aria-label='Small chart'
              role='group'>
              <rect
                x={4}
                y={4}
                width={52}
                height={16}
                tabIndex={0}
                aria-label='Spread'
                {...TIP_TERM}
              />
            </svg>
          }>
          chart
        </HoverCard>{' '}
        card.
      </p>
      <Modal title='Stock note' trigger='Open stock note'>
        <p className='prose'>
          Stock keeps a{' '}
          <span tabIndex={0} {...TIP_NOTE}>
            margin
          </span>
          .
        </p>
      </Modal>
      <TipLayer />
    </div>
  </section>
);
