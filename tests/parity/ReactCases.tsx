/**
 * @fileoverview React side of the parity scenes. Each scene must match its
 * twin in `SvelteCases.svelte` element for element.
 *
 * @module tests/parity/ReactCases
 * @version 1.0.0
 * @author Typeir
 * @since 0.1.0
 */

import type { NumericValue } from '@arkhe/core';
import {
  ArkheProvider,
  Button,
  Chip,
  Field,
  Icon,
  Modal,
  NumericInput,
  Popover,
  Progress,
  Select,
  Skeleton,
  SkeletonGroup,
  Status,
  Tabs,
  TextArea,
  TextInput,
} from '@arkhe/react';
import { type JSX, type ReactNode, useState } from 'react';
import { FORM_SCENES } from './ReactFormCases';
import { HINT_SCENES } from './ReactHintCases';
import { PROSE_SCENES } from './ReactProseCases';
import { SECTION_SCENES } from './ReactSectionCases';
import { SELECT_SCENES } from './ReactSelectCases';
import {
  TAB_ITEMS,
  TAB_STAGES,
  TAB_TEXT,
  TWIN_OPTIONS,
  TWIN_TABS,
} from './scenes';

/**
 * Button scene: every variant, a toggle and a link.
 *
 * @component
 * @returns {JSX.Element} Scene.
 */
const Buttons = (): JSX.Element => {
  const [pressed, setPressed] = useState(false);
  return (
    <>
      <Button>Default</Button>
      <Button variant='primary'>Primary</Button>
      <Button variant='ghost' icon='plus'>
        New
      </Button>
      <Button variant='danger' disabled>
        Danger
      </Button>
      <Button icon='x' label='Close' />
      <Button icon='plus' label='Add' shape='rhombus' />
      <Button icon='x' label='Shut' size='xl' />
      <Button icon='x' label='Dismiss' shape='plain' tone='danger' />
      <Button icon='plus' iconSide='end' dashed>
        More
      </Button>
      <Button icon='plus' shape='rhombus' size='s'>
        Add spell
      </Button>
      <Button pressed={pressed} onClick={() => setPressed(!pressed)}>
        Toggle
      </Button>
      <Button href='#a'>Link</Button>
      <Button href='#b' disabled>
        Dead link
      </Button>
    </>
  );
};

/**
 * Tabs scene whose items change on a button press.
 *
 * @component
 * @returns {JSX.Element} Scene.
 */
const ChangingTabs = (): JSX.Element => {
  const [stage, setStage] = useState(0);
  return (
    <>
      <Button onClick={() => setStage(stage + 1)}>Change tabs</Button>
      <Tabs
        items={TAB_STAGES[stage] ?? TAB_ITEMS}
        label='Sheet'
        panels={TAB_TEXT}
      />
    </>
  );
};

/**
 * Number field held by its parent.
 *
 * @component
 * @returns {JSX.Element} Scene.
 */
const ControlledNumeric = (): JSX.Element => {
  const [value, setValue] = useState<NumericValue>(5);
  const [log, setLog] = useState<readonly NumericValue[]>([]);
  return (
    <>
      <NumericInput
        label='Speed'
        value={value}
        onValueChange={(next) => {
          setLog((entries) => [...entries, next]);
          setValue(next === null ? null : Math.min(next, 10));
        }}
      />
      <Button onClick={() => setValue(8)}>Set 8</Button>
      <output>{log.join(' ')}</output>
    </>
  );
};

/**
 * Modal scene whose description can be dropped.
 *
 * @component
 * @returns {JSX.Element} Scene.
 */
const DescribedModal = (): JSX.Element => {
  const [described, setDescribed] = useState(true);
  return (
    <Modal
      title='Rest'
      description={described ? 'Recover.' : undefined}
      trigger='Open'>
      <Button onClick={() => setDescribed(false)}>Drop description</Button>
    </Modal>
  );
};

/**
 * Skeleton scene that loads on a button press.
 *
 * @component
 * @returns {JSX.Element} Scene.
 */
const LoadingSkeleton = (): JSX.Element => {
  const [loading, setLoading] = useState(true);
  const [revealed, setRevealed] = useState(0);
  return (
    <>
      <Button onClick={() => setLoading(!loading)}>Toggle loading</Button>
      <output>{revealed}</output>
      <SkeletonGroup
        loading={loading}
        onRevealed={() => setRevealed((n) => n + 1)}
        skeleton={
          <>
            <Skeleton width='40%' />
            <Skeleton shape='block' height='3rem' />
          </>
        }>
        <p>Loaded.</p>
      </SkeletonGroup>
    </>
  );
};

/**
 * React scenes by name; each must match its Svelte twin.
 *
 * @constant SCENES
 * @type {Readonly<Record<string, () => ReactNode>>}
 */
const SCENES: Readonly<Record<string, () => ReactNode>> = {
  buttons: () => <Buttons />,
  chips: () => (
    <>
      <Chip label='neutral' />
      <Chip label='accent' tone='accent' icon='check' />
      <Chip label='charge' onRemove={() => undefined} />
    </>
  ),
  fields: () => (
    <>
      <Field label='Name' readout='6 / 24' hint='Shown on the sheet.'>
        {(control) => <TextInput {...control} defaultValue='Rhomus' />}
      </Field>
      <Field label='Bloodline' error='Pick one.'>
        {(control) => <TextInput {...control} placeholder='Homunculus' />}
      </Field>
      <Field label='Notes'>
        {(control) => <TextArea {...control} rows={3} />}
      </Field>
    </>
  ),
  icons: () => (
    <>
      <Icon name='check' />
      <Icon name='info' label='Details' />
      <Icon name='not-an-icon' />
    </>
  ),
  progress: () => (
    <>
      <Progress value={5} max={10} label='Budget' markers={[2, 8]} showValue />
      <Progress value={13} max={10} label='Load' />
      <Progress max={10} label='Loading' showValue />
    </>
  ),
  skeleton: () => (
    <SkeletonGroup
      loading
      skeleton={
        <>
          <Skeleton width='40%' />
          <Skeleton shape='block' height='3rem' />
        </>
      }
    />
  ),
  'skeleton-loading': () => <LoadingSkeleton />,
  status: () => (
    <>
      <Status kind='empty' />
      <Status kind='loading' />
      <Status kind='error' />
      <Status kind='info'>Two rolls left.</Status>
    </>
  ),
  numeric: () => (
    <NumericInput label='Speed' defaultValue={3} min={0} max={10} />
  ),
  'numeric-controlled': () => <ControlledNumeric />,
  locale: () => (
    <ArkheProvider locale='fi' effects={false}>
      <NumericInput label='Nopeus' defaultValue={1234.5} />
      <Progress value={1234.5} max={2000} label='Budjetti' />
    </ArkheProvider>
  ),
  tabs: () => <Tabs items={TAB_ITEMS} label='Sheet' panels={TAB_TEXT} />,
  'tabs-change': () => <ChangingTabs />,
  duplicates: () => (
    <>
      <Progress value={5} max={10} label='Budget' markers={[2, 2]} />
      <Tabs items={TWIN_TABS} label='Sheet' panels={TAB_TEXT} />
      <Select label='Spell' items={TWIN_OPTIONS} searchable />
    </>
  ),
  modal: () => (
    <Modal title='Rest' description='Recover.' trigger='Open'>
      Body
    </Modal>
  ),
  'modal-description': () => <DescribedModal />,
  ...HINT_SCENES,
  popover: () => (
    <Popover trigger='Filters' title='Filter by'>
      Body
    </Popover>
  ),
  'popover-untitled': () => <Popover trigger='Sort'>Body</Popover>,
  ...SELECT_SCENES,
  ...FORM_SCENES,
  ...SECTION_SCENES,
  ...PROSE_SCENES,
};

/**
 * Renders the named scene. Skeleton scenes sit under a provider whose
 * canvas effect is off unless `fx`.
 *
 * @component
 * @param {{ name: string; fx?: boolean }} props - Scene name, effect on.
 * @returns {JSX.Element} Scene.
 */
export const ReactCases = ({
  name,
  fx = false,
}: {
  name: string;
  fx?: boolean;
}): JSX.Element => {
  const scene = SCENES[name]?.() ?? `missing scene ${name}`;
  return name.startsWith('skeleton') ? (
    <ArkheProvider effects={fx ? {} : false}>{scene}</ArkheProvider>
  ) : (
    <>{scene}</>
  );
};
