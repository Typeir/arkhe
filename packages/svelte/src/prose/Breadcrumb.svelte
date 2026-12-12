<!--
@component
Renders the trail of links above a page title. Renders on a server, so its accessible name
is a prop.
-->
<script module lang="ts">
  import type { Snippet } from 'svelte';

  /**
   * Props of Breadcrumb.
   *
   * @interface BreadcrumbProps
   * @property {string} label - Accessible name of the navigation, in the page's language.
   * @property {Snippet} children - Links and separators, as authored.
   */
  export interface BreadcrumbProps {
    label: string;
    children: Snippet;
  }
</script>

<script lang="ts">
  import { ARKHE_CLASS, partAttrs } from '@arkhe/core';

  let { label, children }: BreadcrumbProps = $props();
</script>

<nav
  class={ARKHE_CLASS}
  {...partAttrs('breadcrumb', 'root')}
  aria-label={label}>
  {@render children()}
</nav>
