<!--
@component
Renders a callout: a side note in running text on a ruled edge, with a tone, a
size and a tag. A toned note shows a tag, so colour alone never tells tones
apart unless the host empties it. Renders on a server.
-->
<script module lang="ts">
  import type { CalloutSize, CalloutTone } from '@arkhe/core';
  import type { Snippet } from 'svelte';

  /**
   * Props of Callout.
   *
   * @interface CalloutProps
   * @property {CalloutTone} [tone] - Colour of the rule and tag. Defaults to `neutral`.
   * @property {CalloutSize} [size] - Weight: `s` annotates in small text, `m` is a block note. Defaults to `m`.
   * @property {string} [tag] - Small caps label before the text; the tone's name in words. Defaults to the tone's English tag, none for `neutral`; an empty string shows none.
   * @property {Snippet} children - Note text.
   */
  export interface CalloutProps {
    tone?: CalloutTone;
    size?: CalloutSize;
    tag?: string;
    children: Snippet;
  }
</script>

<script lang="ts">
  import {
    ARKHE_CLASS,
    calloutAttrs,
    calloutTag,
    partAttrs,
  } from '@arkhe/core';

  let { tone = 'neutral', size = 'm', tag, children }: CalloutProps = $props();
  const shown = $derived(calloutTag(tone, tag));
</script>

<div
  class={ARKHE_CLASS}
  {...partAttrs('callout', 'root')}
  {...calloutAttrs(tone, size)}>
  {#if shown}<b {...partAttrs('callout', 'tag')}>{shown}</b
    >{/if}{@render children()}
</div>
