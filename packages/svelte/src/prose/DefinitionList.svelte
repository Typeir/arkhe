<!--
@component
Renders a definition list: a native `dl` drawn as two columns, terms beside
their descriptions. Renders on a server.
-->
<script module lang="ts">
  import type { Snippet } from 'svelte';

  /**
   * Props of DefinitionList.
   *
   * @interface DefinitionListProps
   * @property {Snippet} children - `dt` and `dd` elements, in pairs.
   */
  export interface DefinitionListProps {
    children: Snippet;
  }
</script>

<script lang="ts">
  import { ARKHE_CLASS, partAttrs } from '@arkhe/core';

  let { children }: DefinitionListProps = $props();
</script>

<dl class={ARKHE_CLASS} {...partAttrs('definition-list', 'root')}>
  {@render children()}
</dl>
