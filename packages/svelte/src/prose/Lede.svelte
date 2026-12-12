<!--
@component
Renders a lede: the opening paragraph of a page, larger and quieter than the
text under it. Renders on a server.
-->
<script module lang="ts">
  import type { Snippet } from 'svelte';

  /**
   * Props of Lede.
   *
   * @interface LedeProps
   * @property {Snippet} children - Paragraph text.
   */
  export interface LedeProps {
    children: Snippet;
  }
</script>

<script lang="ts">
  import { ARKHE_CLASS, partAttrs } from '@arkhe/core';

  let { children }: LedeProps = $props();
</script>

<p class={ARKHE_CLASS} {...partAttrs('lede', 'root')}>{@render children()}</p>
