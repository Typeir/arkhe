<!--
@component
Svelte side of the prose parity scenes: Lede, Small, Faint, Quote, Callout,
DefinitionList, Breadcrumb, Pager.
Each must match its twin in `ReactProseCases.tsx`.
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

  /**
   * Props of SvelteProseCases.
   *
   * @interface Props
   * @property {string} name - Scene name.
   */
  interface Props {
    name: string;
  }

  let { name }: Props = $props();
</script>

{#if name === 'prose'}
  <Breadcrumb label="Trail">
    <a href="/a">Home</a>
    <span aria-hidden="true">/</span>
    <span aria-current="page">Here</span>
  </Breadcrumb>
  <Lede>Old <em>roads</em></Lede>
  <Small>Fine print</Small>
  <p>Body <Faint>aside</Faint></p>
  <Quote>Words<cite>Source</cite></Quote>
  <Callout>Plain</Callout>
  <Callout tone="accent" size="s" tag="Ruled">Settled</Callout>
  <Callout tone="warning" tag=""><strong>Stale.</strong> Check it</Callout>
  <DefinitionList>
    <dt>Range</dt>
    <dd>30 m</dd>
  </DefinitionList>
  <Callout tone="accent">Defaulted</Callout>
  <Pager label="Other pages">
    <a href="/a">Previous</a>
    <a href="/b">Next</a>
  </Pager>
{:else}
  missing scene {name}
{/if}
