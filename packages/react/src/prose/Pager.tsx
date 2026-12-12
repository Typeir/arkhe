/**
 * @fileoverview Pager: a row of links to sibling pages under a rule. Renders on a server, so its
 * accessible name is a prop.
 *
 * @module packages/react/src/prose/Pager
 * @version 1.0.0
 * @author Typeir
 * @since 0.6.0
 */

import type { JSX, ReactNode } from 'react';
import { ARKHE_CLASS, partAttrs } from '@arkhe/core';

/**
 * Props of Pager.
 *
 * @interface PagerProps
 * @property {string} label - Accessible name of the navigation, in the page's language.
 * @property {ReactNode} children - Links, in order.
 */
export interface PagerProps {
  readonly label: string;
  readonly children: ReactNode;
}

/**
 * Renders a row of links to sibling pages under a rule.
 *
 * @component
 * @param {PagerProps} props - Component props.
 * @param {string} props.label - Accessible name.
 * @param {ReactNode} props.children - Links.
 * @returns {JSX.Element} Navigation.
 */
export const Pager = ({ label, children }: PagerProps): JSX.Element => (
  <nav
    className={ARKHE_CLASS}
    {...partAttrs('pager', 'root')}
    aria-label={label}>
    {children}
  </nav>
);
