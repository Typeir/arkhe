/**
 * @fileoverview React specimen section for separators: a side pane sized by
 * a vertical bar, and a notes pane under the canvas sized by a flat one that
 * sits before it.
 *
 * @module apps/showcase/src/react/PaneSection
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */

import { Separator } from '@arkhe/react';
import { type JSX, useId, useState } from 'react';
import { SPECIMEN_PANES, SPECIMEN_SECTIONS } from '../specimen';

/**
 * Renders the resizable panes.
 *
 * @component
 * @returns {JSX.Element} Section.
 */
export const PaneSection = (): JSX.Element => {
  const id = useId();
  const [side, setSide] = useState<number>(SPECIMEN_PANES.side.defaultValue);
  const [notes, setNotes] = useState<number>(SPECIMEN_PANES.notes.defaultValue);
  return (
    <section className='specimen' id='panes'>
      <h2>{SPECIMEN_SECTIONS.panes}</h2>
      <div className='panes'>
        <aside id={`${id}-side`} style={{ inlineSize: side }}>
          Layers, {side} px
        </aside>
        <Separator
          label='Resize layers'
          controls={`${id}-side`}
          value={side}
          onValueChange={setSide}
          {...SPECIMEN_PANES.side}
        />
        <div className='panes-main'>
          <p>Canvas</p>
          <Separator
            label='Resize notes'
            orientation='horizontal'
            reverse
            controls={`${id}-notes`}
            value={notes}
            onValueChange={setNotes}
            {...SPECIMEN_PANES.notes}
          />
          <aside id={`${id}-notes`} style={{ blockSize: notes }}>
            Notes, {notes} px
          </aside>
        </div>
      </div>
    </section>
  );
};
