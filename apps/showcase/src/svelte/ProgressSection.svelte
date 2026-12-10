<!--
@component
Svelte specimen section for Progress: a budget bar with markers, stepped down
and up by two buttons, past its maximum too.
-->
<script lang="ts">
  import { Button, Progress } from '@arkhe/svelte';
  import { SPECIMEN_PROGRESS, SPECIMEN_SECTIONS } from '../specimen';

  let value = $state<number>(SPECIMEN_PROGRESS.start);
</script>

<section class="specimen" id="progress">
  <h2>{SPECIMEN_SECTIONS.progress}</h2>
  <div class="row">
    <div class="stack">
      <Progress
        {value}
        max={SPECIMEN_PROGRESS.max}
        markers={SPECIMEN_PROGRESS.markers}
        label="Budget"
        showValue />
      <div class="row">
        <Button icon="minus" label="Less" onclick={() => (value -= 1)} />
        <Button icon="plus" label="More" onclick={() => (value += 1)} />
      </div>
    </div>
  </div>
</section>
