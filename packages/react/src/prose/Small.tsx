/**
 * @fileoverview Small: a secondary paragraph in small text. Renders on a
 * server.
 *
 * @module packages/react/src/prose/Small
 * @version 1.0.0
 * @author Typeir
 * @since 0.6.0
 */

import type { JSX, ReactNode } from 'react';
import { ARKHE_CLASS, partAttrs } from '@arkhe/core';

/**
 * Props of Small.
 *
 * @interface SmallProps
 * @property {ReactNode} children - Paragraph text.
 */
export interface SmallProps {
  readonly children: ReactNode;
}

/**
 * Renders a small secondary paragraph.
 *
 * @component
 * @param {SmallProps} props - Component props.
 * @returns {JSX.Element} Paragraph.
 */
export const Small = ({ children }: SmallProps): JSX.Element => (
  <p className={ARKHE_CLASS} {...partAttrs('small', 'root')}>
    {children}
  </p>
);
