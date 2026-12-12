<!--
@component
Renders a block quotation on a ruled edge. A `cite` element among its
children is drawn as the source line. Renders on a server.
-->
<script module lang="ts">
  import type { Snippet } from 'svelte';

  /**
   * Props of Quote.
   *
   * @interface QuoteProps
   * @property {Snippet} children - Quoted text, then an optional `cite` naming the source.
   */
  export interface QuoteProps {
    children: Snippet;
  }
</script>

<script lang="ts">
  import { ARKHE_CLASS, partAttrs } from '@arkhe/core';

  let { children }: QuoteProps = $props();
</script>

<blockquote class={ARKHE_CLASS} {...partAttrs('quote', 'root')}>
  {@render children()}
</blockquote>
