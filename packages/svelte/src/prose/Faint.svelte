<!--
@component
Renders a faint inline aside in small secondary text. Renders on a server.
-->
<script module lang="ts">
  import type { Snippet } from 'svelte';

  /**
   * Props of Faint.
   *
   * @interface FaintProps
   * @property {Snippet} children - Aside text.
   */
  export interface FaintProps {
    children: Snippet;
  }
</script>

<script lang="ts">
  import { ARKHE_CLASS, partAttrs } from '@arkhe/core';

  let { children }: FaintProps = $props();
</script>

<span class={ARKHE_CLASS} {...partAttrs('faint', 'root')}
  >{@render children()}</span>
