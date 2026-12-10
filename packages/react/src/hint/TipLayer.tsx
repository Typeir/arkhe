/**
 * @fileoverview TipLayer: the one client piece of delegated tips. Mounted
 * once per root node, it shows a tip for every element that carries the
 * attributes of `tipAttrs` or `richTipAttrs`, SVG marks included, with no
 * component or machine per target. It portals the shared plain tip and the
 * proxy anchor into the environment's container after hydration, so server
 * markup holds neither.
 *
 * @module packages/react/src/hint/TipLayer
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */

'use client';

import {
  ARKHE_CLASS,
  partAttrs,
  type Placement,
  TipDelegate,
} from '@arkhe/core';
import { Portal } from '@zag-js/react';
import { type JSX, useEffect, useId, useRef } from 'react';
import { useArkheEnvironment } from '../base/ArkheEnvironment.js';
import { useHydrated } from '../base/useHydrated.js';
import { usePortalContainer } from '../base/usePortalContainer.js';

/**
 * Props of TipLayer.
 *
 * @interface TipLayerProps
 * @property {Placement} [placement] - Side. Defaults to `top`.
 * @property {number} [openDelay] - Milliseconds of hover before opening. Defaults to 400.
 * @property {number} [closeDelay] - Milliseconds after the pointer leaves before closing. Defaults to 150.
 */
export interface TipLayerProps {
  readonly placement?: Placement;
  readonly openDelay?: number;
  readonly closeDelay?: number;
}

/**
 * Listens for tip targets under the environment's root node and shows
 * their tips: on hover after the delay, on keyboard focus and on tap. A
 * tap outside, Escape, a scroll or leaving target and tip closes it.
 *
 * @component
 * @param {TipLayerProps} props - Placement and timing.
 * @returns {JSX.Element | null} Shared tip and anchor, once hydrated.
 */
export const TipLayer = ({
  placement = 'top',
  openDelay = 400,
  closeDelay = 150,
}: TipLayerProps): JSX.Element | null => {
  const env = useArkheEnvironment();
  const container = usePortalContainer();
  const hydrated = useHydrated();
  const id = useId();
  const tip = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!hydrated) return undefined;
    return new TipDelegate({
      getRootNode: env.getRootNode,
      tip: () => tip.current,
      anchor: () => anchor.current,
      placement,
      openDelay,
      closeDelay,
    }).attach();
  }, [hydrated, env, placement, openDelay, closeDelay]);
  if (!hydrated) return null;
  return (
    <Portal container={container} getRootNode={env.getRootNode}>
      <div className={ARKHE_CLASS}>
        <span
          ref={anchor}
          aria-hidden='true'
          {...partAttrs('hint-tip', 'anchor')}
        />
        <div
          ref={tip}
          id={id}
          popover='hint'
          role='tooltip'
          {...partAttrs('hint-tip', 'content')}
        />
      </div>
    </Portal>
  );
};
