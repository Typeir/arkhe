/**
 * @fileoverview Breadcrumb: the trail of links above a page title. Renders on a server, so its
 * accessible name is a prop.
 *
 * @module packages/react/src/prose/Breadcrumb
 * @version 1.0.0
 * @author Typeir
 * @since 0.6.0
 */

import type { JSX, ReactNode } from 'react';
import { ARKHE_CLASS, partAttrs } from '@arkhe/core';

/**
 * Props of Breadcrumb.
 *
 * @interface BreadcrumbProps
 * @property {string} label - Accessible name of the navigation, in the page's language.
 * @property {ReactNode} children - Links and separators, as authored.
 */
export interface BreadcrumbProps {
  readonly label: string;
  readonly children: ReactNode;
}

/**
 * Renders the trail of links above a page title.
 *
 * @component
 * @param {BreadcrumbProps} props - Component props.
 * @param {string} props.label - Accessible name.
 * @param {ReactNode} props.children - Links.
 * @returns {JSX.Element} Navigation.
 */
export const Breadcrumb = ({
  label,
  children,
}: BreadcrumbProps): JSX.Element => (
  <nav
    className={ARKHE_CLASS}
    {...partAttrs('breadcrumb', 'root')}
    aria-label={label}>
    {children}
  </nav>
);
