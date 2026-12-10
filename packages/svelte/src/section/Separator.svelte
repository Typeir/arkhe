<!--
@component
Renders a separator: a focusable bar between two panes that resizes the one
it controls. Drag it, or focus it and use the arrow keys, Home, End and
Enter; a double-click resets the size. The host applies the size to its
pane. `value` binds.
-->
<script module lang="ts">
  import type { SeparatorOrientation } from '@arkhe/core';

  /**
   * Props of Separator.
   *
   * @interface SeparatorProps
   * @property {string} label - Accessible name, e.g. "Resize layer panel".
   * @property {number} [value] - Size of the pane, px; bindable.
   * @property {number} defaultValue - First size when uncontrolled, and the size a reset returns to, px.
   * @property {(value: number) => void} [onValueChange] - Every size change, mid-drag included.
   * @property {(value: number) => void} [onValueCommit] - The size once a drag, key press or reset ends; the moment to store it.
   * @property {number} min - Smallest size, px.
   * @property {number} max - Largest size, px.
   * @property {number} [step] - Arrow key step, px; Shift multiplies it by 4. Defaults to 16.
   * @property {SeparatorOrientation} [orientation] - Way the bar lies. Defaults to `vertical`, between columns.
   * @property {boolean} [reverse] - The pane sits after the bar.
   * @property {string} [controls] - Id of the pane resized.
   */
  export interface SeparatorProps {
    label: string;
    value?: number;
    defaultValue: number;
    onValueChange?: (value: number) => void;
    onValueCommit?: (value: number) => void;
    min: number;
    max: number;
    step?: number;
    orientation?: SeparatorOrientation;
    reverse?: boolean;
    controls?: string;
  }
</script>

<script lang="ts">
  import {
    ARKHE_CLASS,
    clampSize,
    partAttrs,
    SEPARATOR_STEP,
    separatorAttrs,
    SeparatorDrag,
    type SeparatorRules,
  } from '@arkhe/core';
  import { untrack } from 'svelte';

  let {
    label,
    value = $bindable(),
    defaultValue,
    onValueChange,
    onValueCommit,
    min,
    max,
    step = SEPARATOR_STEP,
    orientation = 'vertical',
    reverse = false,
    controls,
  }: SeparatorProps = $props();
  let bar = $state<HTMLDivElement | null>(null);
  const initial = untrack(() => defaultValue);
  const rules = $derived<SeparatorRules>({
    min,
    max,
    defaultValue,
    step,
    orientation,
    reverse,
  });
  const now = $derived(clampSize(value ?? initial, min, max));
  $effect(() => {
    if (!bar) return undefined;
    const element = bar;
    const drag = new SeparatorDrag({
      bar: () => element,
      value: () => now,
      rules: () => rules,
      change: (next) => {
        value = next;
        onValueChange?.(next);
      },
      commit: (next) => {
        onValueCommit?.(next);
      },
    });
    return drag.attach();
  });
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
  bind:this={bar}
  class={ARKHE_CLASS}
  {...partAttrs('separator', 'root')}
  {...separatorAttrs(now, rules, label, controls)}
  tabindex="0">
  <span {...partAttrs('separator', 'grip')} aria-hidden="true">
    <span></span><span></span><span></span>
  </span>
</div>
