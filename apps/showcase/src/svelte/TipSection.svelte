<!--
@component
Svelte specimen section for delegated tips: SVG bars with plain tips, a band
with a rich tip, a term in running text, a mark in a hover card and a term
in a modal, all served by one tip layer.
-->
<script lang="ts">
  import { HoverCard, Modal, RichTip, TipLayer } from '@arkhe/svelte';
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
</script>

<section class="specimen" id="tips">
  <h2>{SPECIMEN_SECTIONS.tips}</h2>
  <div class="row">
    <svg
      class="tip-chart"
      role="group"
      aria-label="Stock"
      viewBox={`0 0 ${TIP_CHART.width} ${TIP_CHART.height}`}
      width={TIP_CHART.width}
      height={TIP_CHART.height}>
      {#each tipBarMarks(TIP_BARS) as bar (bar.label)}
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <g tabindex="0" aria-label={bar.label} {...bar.tip}>
          <rect x={bar.x} y={bar.y} width={bar.width} height={bar.height} />
        </g>
      {/each}
    </svg>
    <svg
      class="tip-band"
      role="group"
      aria-label="Range"
      width={120}
      height={24}>
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <rect
        x={10}
        y={6}
        width={100}
        height={12}
        tabindex="0"
        aria-label="Usual range"
        {...TIP_BAND} />
    </svg>
    <RichTip id={TIP_RICH_ID}>
      <svg class="tip-band" width={160} height={24} aria-hidden="true">
        <rect x={10} y={6} width={140} height={12} />
        <line x1={80} x2={80} y1={2} y2={22} />
      </svg>
      <span class="tip-line">Usual range, with its middle marked.</span>
    </RichTip>
    <p class="prose">
      The
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <span tabindex="0" {...TIP_TERM}>spread</span> has a tip of its own, and
      so does the mark inside the
      <HoverCard title="Chart">
        chart
        {#snippet content()}
          <svg
            class="tip-chart"
            width={60}
            height={24}
            aria-label="Small chart"
            role="group">
            <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
            <rect
              x={4}
              y={4}
              width={52}
              height={16}
              tabindex="0"
              aria-label="Spread"
              {...TIP_TERM} />
          </svg>
        {/snippet}
      </HoverCard> card.
    </p>
    <Modal title="Stock note" trigger="Open stock note">
      <p class="prose">
        Stock keeps a
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <span tabindex="0" {...TIP_NOTE}>margin</span>.
      </p>
    </Modal>
    <TipLayer />
  </div>
</section>
