<!--
@component
Svelte specimen section for running text: a breadcrumb, a lede, a small paragraph, a faint
aside, a quotation with its source, every callout a definition list and a pager.
-->
<script lang="ts">
  import {
    Breadcrumb,
    Callout,
    DefinitionList,
    Faint,
    Lede,
    Pager,
    Quote,
    Small,
  } from '@arkhe/svelte';
  import {
    SPECIMEN_CALLOUTS,
    SPECIMEN_PAGER,
    SPECIMEN_PROSE,
    SPECIMEN_TERMS,
    SPECIMEN_TRAIL,
  } from '../proseSpecimen';
  import { SPECIMEN_SECTIONS } from '../specimen';
</script>

<section class="specimen" id="prose">
  <h2>{SPECIMEN_SECTIONS.prose}</h2>
  <div class="running">
    <Breadcrumb label={SPECIMEN_TRAIL.label}>
      {#each SPECIMEN_TRAIL.links as [text, href] (text)}<a {href}>{text}</a
        ><span aria-hidden="true">/</span>{/each}<span aria-current="page"
        >{SPECIMEN_TRAIL.here}</span>
    </Breadcrumb>
    <Lede>{SPECIMEN_PROSE.lede}</Lede>
    <p>
      {SPECIMEN_PROSE.body}
      <Faint>{SPECIMEN_PROSE.faint}</Faint>
    </p>
    <Small>{SPECIMEN_PROSE.small}</Small>
    <Quote>
      {SPECIMEN_PROSE.quote}<cite>{SPECIMEN_PROSE.source}</cite>
    </Quote>
    {#each SPECIMEN_CALLOUTS as { tone, size, tag, text } (text)}
      <Callout {tone} {size} {tag}>{text}</Callout>
    {/each}
    <Callout tone="warning">
      <strong>{SPECIMEN_PROSE.strong}</strong>
      {SPECIMEN_PROSE.flagged}
    </Callout>
    <DefinitionList>
      {#each SPECIMEN_TERMS as [term, description] (term)}
        <dt>{term}</dt>
        <dd>{description}</dd>
      {/each}
    </DefinitionList>
    <Pager label={SPECIMEN_PAGER.label}>
      {#each SPECIMEN_PAGER.links as [text, href] (text)}
        <a {href}>{text}</a>
      {/each}
    </Pager>
  </div>
</section>
