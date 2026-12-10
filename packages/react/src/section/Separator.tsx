/**
 * @fileoverview Separator: a focusable bar between two panes that resizes
 * the one it controls, on core `SeparatorDrag`. The host applies the size to
 * its pane; the bar reports it and never measures the pane.
 *
 * @module packages/react/src/section/Separator
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */

'use client';

import {
  ARKHE_CLASS,
  clampSize,
  partAttrs,
  SEPARATOR_STEP,
  separatorAttrs,
  SeparatorDrag,
  type SeparatorOrientation,
  type SeparatorRules,
} from '@arkhe/core';
import { type JSX, useEffect, useEffectEvent, useRef } from 'react';
import { useControllable } from '../base/useControllable.js';

/**
 * Props of Separator.
 *
 * @interface SeparatorProps
 * @property {string} label - Accessible name, e.g. "Resize layer panel".
 * @property {number} [value] - Size of the pane, px; makes it controlled.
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
  readonly label: string;
  readonly value?: number;
  readonly defaultValue: number;
  readonly onValueChange?: (value: number) => void;
  readonly onValueCommit?: (value: number) => void;
  readonly min: number;
  readonly max: number;
  readonly step?: number;
  readonly orientation?: SeparatorOrientation;
  readonly reverse?: boolean;
  readonly controls?: string;
}

/**
 * Renders a separator bar. Drag it, or focus it and use the arrow keys,
 * Home, End and Enter; a double-click resets the size.
 *
 * @component
 * @param {SeparatorProps} props - Component props.
 * @param {string} props.label - Accessible name.
 * @param {number} [props.value] - Controlled size, px.
 * @param {number} props.defaultValue - First and reset size, px.
 * @param {(value: number) => void} [props.onValueChange] - Every size change.
 * @param {(value: number) => void} [props.onValueCommit] - Size once an interaction ends.
 * @param {number} props.min - Smallest size, px.
 * @param {number} props.max - Largest size, px.
 * @param {number} [props.step] - Arrow key step, px.
 * @param {SeparatorOrientation} [props.orientation] - Way the bar lies.
 * @param {boolean} [props.reverse] - The pane sits after the bar.
 * @param {string} [props.controls] - Id of the pane resized.
 * @returns {JSX.Element} Separator bar.
 */
export const Separator = ({
  label,
  value,
  defaultValue,
  onValueChange,
  onValueCommit,
  min,
  max,
  step = SEPARATOR_STEP,
  orientation = 'vertical',
  reverse = false,
  controls,
}: SeparatorProps): JSX.Element => {
  const bar = useRef<HTMLDivElement>(null);
  const size = useControllable<number>({
    value,
    defaultValue: clampSize(defaultValue, min, max),
    onChange: onValueChange,
  });
  const rules: SeparatorRules = {
    min,
    max,
    defaultValue,
    step,
    orientation,
    reverse,
  };
  const now = clampSize(size.current, min, max);
  const readValue = useEffectEvent(() => now);
  const readRules = useEffectEvent(() => rules);
  const change = useEffectEvent((next: number) => {
    size.commit(next);
  });
  const commit = useEffectEvent((next: number) => {
    onValueCommit?.(next);
  });
  useEffect(() => {
    const drag = new SeparatorDrag({
      bar: () => bar.current,
      value: () => readValue(),
      rules: () => readRules(),
      change: (next) => {
        change(next);
      },
      commit: (next) => {
        commit(next);
      },
    });
    return drag.attach();
  }, []);
  return (
    <div
      ref={bar}
      className={ARKHE_CLASS}
      {...partAttrs('separator', 'root')}
      {...separatorAttrs(now, rules, label, controls)}
      tabIndex={0}>
      <span {...partAttrs('separator', 'grip')} aria-hidden='true'>
        <span />
        <span />
        <span />
      </span>
    </div>
  );
};
