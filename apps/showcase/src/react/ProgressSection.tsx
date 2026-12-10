/**
 * @fileoverview React specimen section for Progress: a budget bar with
 * markers, stepped down and up by two buttons, past its maximum too.
 *
 * @module apps/showcase/src/react/ProgressSection
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */

import { Button, Progress } from '@arkhe/react';
import { type JSX, useState } from 'react';
import { SPECIMEN_PROGRESS, SPECIMEN_SECTIONS } from '../specimen';

/**
 * Renders the progress bar and its steppers.
 *
 * @component
 * @returns {JSX.Element} Section.
 */
export const ProgressSection = (): JSX.Element => {
  const [value, setValue] = useState<number>(SPECIMEN_PROGRESS.start);
  return (
    <section className='specimen' id='progress'>
      <h2>{SPECIMEN_SECTIONS.progress}</h2>
      <div className='row'>
        <div className='stack'>
          <Progress
            value={value}
            max={SPECIMEN_PROGRESS.max}
            markers={SPECIMEN_PROGRESS.markers}
            label='Budget'
            showValue
          />
          <div className='row'>
            <Button
              icon='minus'
              label='Less'
              onClick={() => {
                setValue(value - 1);
              }}
            />
            <Button
              icon='plus'
              label='More'
              onClick={() => {
                setValue(value + 1);
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
