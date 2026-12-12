<!--
@component
Renders a row of links to sibling pages under a rule. Renders on a server, so its accessible name
is a prop.
-->
<script module lang="ts">
  import type { Snippet } from 'svelte';

  /**
   * Props of Pager.
   *
   * @interface PagerProps
   * @property {string} label - Accessible name of the navigation, in the page's language.
   * @property {Snippet} children - Links, in order.
   */
  export interface PagerProps {
    label: string;
    children: Snippet;
  }
</script>

<script lang="ts">
  import { ARKHE_CLASS, partAttrs } from '@arkhe/core';

  let { label, children }: PagerProps = $props();
</script>

<nav class={ARKHE_CLASS} {...partAttrs('pager', 'root')} aria-label={label}>
  {@render children()}
</nav>
