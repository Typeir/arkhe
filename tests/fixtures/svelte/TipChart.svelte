<!--
@component
Test fixture: an SVG chart whose marks carry a plain and a rich tip, the
rich tip, a tooltip, text outside, and one tip layer, optionally inside an
environment with its own container.
-->
<script lang="ts">
  import type { Placement } from '@arkhe/core';
  import {
    ArkheEnvironment,
    RichTip,
    richTipAttrs,
    tipAttrs,
    TipLayer,
    Tooltip,
  } from '@arkhe/svelte';

  /**
   * Props of TipChart.
   *
   * @interface Props
   * @property {Placement} [placement] - Layer placement.
   * @property {number} [openDelay] - Layer open delay.
   * @property {HTMLElement} [container] - Environment portal target.
   */
  interface Props {
    placement?: Placement;
    openDelay?: number;
    container?: HTMLElement;
  }

  let { placement, openDelay, container }: Props = $props();
</script>

<ArkheEnvironment {container}>
  <Tooltip content="Halves damage." openDelay={0} closeDelay={0}
    >resistance</Tooltip>
  <svg aria-label="Chart" role="group">
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <g tabindex="0" aria-label="Iron" {...tipAttrs('Iron\n12 units')}>
      <rect width="10" height="10" />
    </g>
    <rect aria-label="Band" width="10" height="4" {...richTipAttrs('band')} />
  </svg>
  <RichTip id="band">Usual range</RichTip>
  <p>outside</p>
  <TipLayer {placement} {openDelay} />
</ArkheEnvironment>
