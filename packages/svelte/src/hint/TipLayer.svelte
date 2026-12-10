<!--
@component
The one client piece of delegated tips. Mounted once per root node, it shows
a tip for every element that carries the attributes of `tipAttrs` or
`richTipAttrs`, SVG marks included, with no component or machine per target:
on hover after the delay, on keyboard focus and on tap. A tap outside,
Escape, a scroll or leaving target and tip closes it. It portals the shared
plain tip and the proxy anchor into the environment's container once
mounted, so server markup holds neither.
-->
<script module lang="ts">
  import type { Placement } from '@arkhe/core';

  /**
   * Props of TipLayer.
   *
   * @interface TipLayerProps
   * @property {Placement} [placement] - Side. Defaults to `top`.
   * @property {number} [openDelay] - Milliseconds of hover before opening. Defaults to `400`.
   * @property {number} [closeDelay] - Milliseconds after the pointer leaves before closing. Defaults to `150`.
   */
  export interface TipLayerProps {
    placement?: Placement;
    openDelay?: number;
    closeDelay?: number;
  }
</script>

<script lang="ts">
  import { ARKHE_CLASS, partAttrs, TipDelegate } from '@arkhe/core';
  import { portal } from '@zag-js/svelte';
  import { useArkheEnvironment } from '../base/environment.js';
  import { useMounted } from '../base/mounted.svelte.js';

  let {
    placement = 'top',
    openDelay = 400,
    closeDelay = 150,
  }: TipLayerProps = $props();
  const env = useArkheEnvironment();
  const mounted = useMounted();
  const id = $props.id();
  let tip = $state<HTMLElement | null>(null);
  let anchor = $state<HTMLElement | null>(null);
  $effect(() => {
    if (!mounted.current) return undefined;
    return new TipDelegate({
      getRootNode: env().getRootNode,
      tip: () => tip,
      anchor: () => anchor,
      placement,
      openDelay,
      closeDelay,
    }).attach();
  });
</script>

{#if mounted.current}<div
    class={ARKHE_CLASS}
    use:portal={{
      container: env().container(),
      getRootNode: env().getRootNode,
    }}>
    <span
      bind:this={anchor}
      aria-hidden="true"
      {...partAttrs('hint-tip', 'anchor')}></span>
    <div
      bind:this={tip}
      {id}
      popover="hint"
      role="tooltip"
      {...partAttrs('hint-tip', 'content')}>
    </div>
  </div>{/if}
