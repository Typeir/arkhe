<!--
@component
Renders a small secondary paragraph. Renders on a server.
-->
<script module lang="ts">
  import type { Snippet } from 'svelte';

  /**
   * Props of Small.
   *
   * @interface SmallProps
   * @property {Snippet} children - Paragraph text.
   */
  export interface SmallProps {
    children: Snippet;
  }
</script>

<script lang="ts">
  import { ARKHE_CLASS, partAttrs } from '@arkhe/core';

  let { children }: SmallProps = $props();
</script>

<p class={ARKHE_CLASS} {...partAttrs('small', 'root')}>{@render children()}</p>
