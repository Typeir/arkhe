/**
 * @fileoverview Callout: a side note in running text on a ruled edge, with a
 * tone, a size and an optional tag. Renders on a server.
 *
 * @module packages/react/src/prose/Callout
 * @version 1.0.0
 * @author Typeir
 * @since 0.6.0
 */

import type { JSX, ReactNode } from 'react';
import {
  ARKHE_CLASS,
  calloutAttrs,
  type CalloutSize,
  calloutTag,
  type CalloutTone,
  hasText,
  partAttrs,
} from '@arkhe/core';

/**
 * Props of Callout.
 *
 * @interface CalloutProps
 * @property {CalloutTone} [tone] - Colour of the rule and tag. Defaults to `neutral`.
 * @property {CalloutSize} [size] - Weight: `s` annotates in small text, `m` is a block note. Defaults to `m`.
 * @property {string} [tag] - Small caps label before the text; the tone's name in words. Defaults to the tone's English tag, none for `neutral`; an empty string shows none.
 * @property {ReactNode} children - Note text.
 */
export interface CalloutProps {
  readonly tone?: CalloutTone;
  readonly size?: CalloutSize;
  readonly tag?: string;
  readonly children: ReactNode;
}

/**
 * Renders a side note. A toned note shows a tag, so colour alone never
 * tells tones apart unless the host empties it.
 *
 * @component
 * @param {CalloutProps} props - Component props.
 * @param {CalloutTone} [props.tone] - Colour.
 * @param {CalloutSize} [props.size] - Weight.
 * @param {string} [props.tag] - Label before the text.
 * @param {ReactNode} props.children - Note text.
 * @returns {JSX.Element} Callout.
 */
export const Callout = ({
  tone = 'neutral',
  size = 'm',
  tag,
  children,
}: CalloutProps): JSX.Element => {
  const shown = calloutTag(tone, tag);
  return (
    <div
      className={ARKHE_CLASS}
      {...partAttrs('callout', 'root')}
      {...calloutAttrs(tone, size)}>
      {hasText(shown) ? <b {...partAttrs('callout', 'tag')}>{shown}</b> : null}
      {children}
    </div>
  );
};
