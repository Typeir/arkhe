<!--
@component
Svelte specimen section for separators: a side pane sized by a vertical bar,
and a notes pane under the canvas sized by a flat one that sits before it.
-->
<script lang="ts">
  import { Separator } from '@arkhe/svelte';
  import { SPECIMEN_PANES, SPECIMEN_SECTIONS } from '../specimen';

  const id = $props.id();
  let side = $state<number>(SPECIMEN_PANES.side.defaultValue);
  let notes = $state<number>(SPECIMEN_PANES.notes.defaultValue);
</script>

<section class="specimen" id="panes">
  <h2>{SPECIMEN_SECTIONS.panes}</h2>
  <div class="panes">
    <aside id={`${id}-side`} style:inline-size={`${side}px`}>
      Layers, {side} px
    </aside>
    <Separator
      label="Resize layers"
      controls={`${id}-side`}
      bind:value={side}
      {...SPECIMEN_PANES.side} />
    <div class="panes-main">
      <p>Canvas</p>
      <Separator
        label="Resize notes"
        orientation="horizontal"
        reverse
        controls={`${id}-notes`}
        bind:value={notes}
        {...SPECIMEN_PANES.notes} />
      <aside id={`${id}-notes`} style:block-size={`${notes}px`}>
        Notes, {notes} px
      </aside>
    </div>
  </div>
</section>
