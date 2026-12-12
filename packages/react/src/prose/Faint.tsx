/**
 * @fileoverview Faint: an inline aside in small secondary text. Renders on a
 * server.
 *
 * @module packages/react/src/prose/Faint
 * @version 1.0.0
 * @author Typeir
 * @since 0.6.0
 */

import type { JSX, ReactNode } from 'react';
import { ARKHE_CLASS, partAttrs } from '@arkhe/core';

/**
 * Props of Faint.
 *
 * @interface FaintProps
 * @property {ReactNode} children - Aside text.
 */
export interface FaintProps {
  readonly children: ReactNode;
}

/**
 * Renders a faint inline aside.
 *
 * @component
 * @param {FaintProps} props - Component props.
 * @returns {JSX.Element} Span.
 */
export const Faint = ({ children }: FaintProps): JSX.Element => (
  <span className={ARKHE_CLASS} {...partAttrs('faint', 'root')}>
    {children}
  </span>
);
