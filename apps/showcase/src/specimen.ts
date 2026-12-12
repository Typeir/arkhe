/**
 * @fileoverview Specimen data every target renders, so the React, Svelte and
 * static pages show the same components with the same values.
 *
 * @module apps/showcase/src/specimen
 * @version 1.0.0
 * @author Typeir
 * @since 0.1.0
 */

import {
  type AccordionItem,
  ARKHE_ICON_NAMES,
  filterOptions,
  type MenuEntry,
  type RadioItem,
  type SelectOption,
  type TabItem,
  type ToggleItem,
} from '@arkhe/core';

/**
 * Button sizes shown as a row of icon-only buttons, smallest first.
 *
 * @constant SPECIMEN_BUTTON_SIZES
 * @type {readonly ('xs' | 's' | 'm' | 'l' | 'xl')[]}
 */
export const SPECIMEN_BUTTON_SIZES = ['xs', 's', 'm', 'l', 'xl'] as const;

/**
 * Chips shown in the removable list, in order.
 *
 * @constant SPECIMEN_CHIPS
 * @type {readonly string[]}
 */
export const SPECIMEN_CHIPS = [
  'resistance',
  'reactive',
  'charge',
  'temp-hp',
] as const;

/**
 * Chip tones, one sample each.
 *
 * @constant SPECIMEN_TONES
 * @type {readonly string[]}
 */
export const SPECIMEN_TONES = [
  'neutral',
  'accent',
  'emphasis',
  'warning',
  'danger',
] as const;

/**
 * Icons in the icon grid: Arkhé's own, plus one name no set provides.
 *
 * @constant SPECIMEN_ICONS
 * @type {readonly string[]}
 */
export const SPECIMEN_ICONS: readonly string[] = [
  ...ARKHE_ICON_NAMES,
  'not-an-icon',
];

/**
 * Progress sample: starting value, maximum and markers.
 *
 * @constant SPECIMEN_PROGRESS
 * @type {{ readonly start: number; readonly max: number; readonly markers: readonly number[] }}
 */
export const SPECIMEN_PROGRESS = {
  start: 6,
  max: 10,
  markers: [2, 5, 8],
} as const;

/**
 * Pane sample: first size and bounds of the side pane and the notes pane, px.
 *
 * @constant SPECIMEN_PANES
 * @type {Readonly<Record<'side' | 'notes', { readonly defaultValue: number; readonly min: number; readonly max: number }>>}
 */
export const SPECIMEN_PANES = {
  side: { defaultValue: 220, min: 120, max: 360 },
  notes: { defaultValue: 96, min: 48, max: 160 },
} as const;

/**
 * Section ids and titles, in page order.
 *
 * @constant SPECIMEN_SECTIONS
 * @type {Readonly<Record<string, string>>}
 */
export const SPECIMEN_SECTIONS = {
  buttons: 'Buttons',
  fields: 'Fields',
  numeric: 'Number fields',
  chips: 'Chips',
  icons: 'Icons',
  progress: 'Progress',
  skeleton: 'Skeleton',
  status: 'Status',
  tabs: 'Tabs',
  modal: 'Modal',
  floating: 'Floating',
  tips: 'Delegated tips',
  select: 'Select',
  choices: 'Choices',
  sections: 'Sections',
  panes: 'Panes',
  prose: 'Prose',
  ikuisuus: 'Ikuisuus keywords',
} as const;

/**
 * Spells offered by the specimen selects and picker.
 *
 * @constant SPECIMEN_SPELLS
 * @type {readonly SelectOption[]}
 */
export const SPECIMEN_SPELLS: readonly SelectOption[] = [
  { value: 'fireball', label: 'Fireball', description: 'Level 3 · evocation' },
  {
    value: 'frost-ray',
    label: 'Frost ray',
    description: 'Level 1 · evocation',
  },
  { value: 'ward', label: 'Ward', description: 'Level 2 · abjuration' },
  { value: 'paa', label: 'Pään suoja', description: 'Level 1 · abjuration' },
  {
    value: 'sealed',
    label: 'Sealed rite',
    description: 'Locked',
    disabled: true,
  },
];

/**
 * Schools offered by the specimen plain select, in two groups.
 *
 * @constant SPECIMEN_SCHOOLS
 * @type {readonly SelectOption[]}
 */
export const SPECIMEN_SCHOOLS: readonly SelectOption[] = [
  { value: 'abjuration', label: 'Abjuration', group: 'Guarding' },
  { value: 'divination', label: 'Divination', group: 'Guarding' },
  { value: 'evocation', label: 'Evocation', group: 'Shaping' },
  { value: 'illusion', label: 'Illusion', group: 'Shaping' },
];

/**
 * Two thousand runes for the specimen long lists, drawn as virtual rows.
 *
 * @constant SPECIMEN_RUNES
 * @type {readonly SelectOption[]}
 */
export const SPECIMEN_RUNES: readonly SelectOption[] = Array.from(
  { length: 2000 },
  (_, at) => ({ value: `rune-${at + 1}`, label: `Rune ${at + 1}` }),
);

/**
 * Grouped search results for the specimen search box.
 *
 * @constant SPECIMEN_SEARCH
 * @type {readonly SelectOption[]}
 */
export const SPECIMEN_SEARCH: readonly SelectOption[] = [
  ...SPECIMEN_SPELLS.slice(0, 3).map((spell) => ({
    ...spell,
    group: 'Spells',
  })),
  {
    value: 'goblin',
    label: 'Goblin',
    description: 'Creature',
    group: 'Creatures',
  },
  {
    value: 'wyrm',
    label: 'Ash wyrm',
    description: 'Creature',
    group: 'Creatures',
  },
];

/**
 * Stands in for a search request: answers `query` from `SPECIMEN_SEARCH`,
 * filtering where the data lives as a server would.
 *
 * @function searchSpecimen
 * @param {string} query - Typed text.
 * @returns {Promise<readonly SelectOption[]>} Matching results.
 */
export async function searchSpecimen(
  query: string,
): Promise<readonly SelectOption[]> {
  return filterOptions(SPECIMEN_SEARCH, query);
}

/**
 * Menu actions shown in the specimen.
 *
 * @constant SPECIMEN_MENU
 * @type {readonly MenuEntry[]}
 */
export const SPECIMEN_MENU: readonly MenuEntry[] = [
  { value: 'rename', label: 'Rename', icon: 'check' },
  { value: 'duplicate', label: 'Duplicate', icon: 'plus' },
  { value: 'archive', label: 'Archive', disabled: true },
  { separator: true },
  { value: 'delete', label: 'Delete', icon: 'x', danger: true },
];

/**
 * Pretends to fetch a card body, to show a hover card loading.
 *
 * @function loadSpecimenCard
 * @returns {Promise<string>} Card text, after a short wait.
 */
export function loadSpecimenCard(): Promise<string> {
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve('Fire fills a sphere; everything in it burns.');
    }, 700),
  );
}

/**
 * Tabs shown in the specimen; one is disabled.
 *
 * @constant SPECIMEN_TABS
 * @type {readonly TabItem[]}
 */
export const SPECIMEN_TABS: readonly TabItem[] = [
  { value: 'stats', label: 'Stats' },
  { value: 'gear', label: 'Gear', disabled: true },
  { value: 'notes', label: 'Notes' },
];

/**
 * Folder tabs, one level per entry: many tabs at the top, a few below.
 *
 * @constant SPECIMEN_FOLDERS
 * @type {readonly (readonly TabItem[])[]}
 */
export const SPECIMEN_FOLDERS: readonly (readonly TabItem[])[] = [
  [
    'Overview',
    'Bloodline',
    'Vocation',
    'Abilities',
    'Equipment',
    'Spells',
    'Feats',
    'Conditions',
    'Notes',
    'Bibliography',
  ].map((label) => ({ value: label.toLowerCase(), label })),
  [
    { value: 'boons', label: 'Boons' },
    { value: 'traits', label: 'Traits' },
    { value: 'lore', label: 'Lore' },
  ],
  [
    { value: 'past', label: 'Past' },
    { value: 'oaths', label: 'Oaths' },
  ],
];

/**
 * Whether the folder at `depth` holds the next level in its tab `value`.
 *
 * @function nestsFolder
 * @param {number} depth - Folder level, from 0.
 * @param {string} value - Tab value.
 * @returns {boolean} The next level opens in this tab.
 */
export function nestsFolder(depth: number, value: string): boolean {
  return (
    depth + 1 < SPECIMEN_FOLDERS.length &&
    SPECIMEN_FOLDERS[depth]?.[0]?.value === value
  );
}

/**
 * Panel text per tab value.
 *
 * @constant SPECIMEN_TAB_TEXT
 * @type {Readonly<Record<string, string>>}
 */
export const SPECIMEN_TAB_TEXT: Readonly<Record<string, string>> = {
  stats: 'Strength 3 · Agility 2 · Wits 4',
  gear: 'Nothing carried.',
  notes: 'Met the ferryman at dusk.',
};

/**
 * Content the skeleton demo reveals: an article, a card and a list.
 *
 * @constant SPECIMEN_REVEAL
 * @type {{ readonly title: string; readonly text: string; readonly card: string; readonly cardText: string }}
 */
export const SPECIMEN_REVEAL = {
  title: 'The ferryman',
  text: 'He waits at the landing each dusk, counts the fare twice and never speaks of the far shore. Those who cross come back quieter.',
  card: 'Lantern',
  cardText: 'Burns for six hours on one flask of oil.',
} as const;

/**
 * Rows of the skeleton demo's list: name, kind, weight.
 *
 * @constant SPECIMEN_REVEAL_ROWS
 * @type {readonly (readonly [string, string, string])[]}
 */
export const SPECIMEN_REVEAL_ROWS: readonly (readonly [
  string,
  string,
  string,
])[] = Array.from({ length: 30 }, (_, i) => [
  `Item ${i + 1}`,
  ['tool', 'food', 'cloth'][i % 3] ?? 'tool',
  `${(i % 5) + 1} kg`,
]);

/**
 * Keeps a number inside [0, 10]; null passes through.
 *
 * @function clampTen
 * @param {number | null} value - Field value.
 * @returns {number | null} Clamped value.
 */
export function clampTen(value: number | null): number | null {
  return value === null ? null : Math.min(Math.max(value, 0), 10);
}

/**
 * Returns the character readout of the name field.
 *
 * @function nameReadout
 * @param {string} name - Current name.
 * @returns {string} Readout, e.g. `7 / 24`.
 */
export function nameReadout(name: string): string {
  return `${name.length} / 24`;
}

/**
 * Units for the specimen radio groups.
 *
 * @constant SPECIMEN_UNITS
 * @type {readonly RadioItem[]}
 */
export const SPECIMEN_UNITS: readonly RadioItem[] = [
  { value: 'metric', label: 'Metric' },
  { value: 'imperial', label: 'Imperial' },
  { value: 'stride', label: 'Stride' },
];

/**
 * Boon options for the specimen pip radio group.
 *
 * @constant SPECIMEN_BOONS
 * @type {readonly RadioItem[]}
 */
export const SPECIMEN_BOONS: readonly RadioItem[] = [
  { value: 'might', label: 'Might' },
  { value: 'grace', label: 'Grace' },
  { value: 'wit', label: 'Wit' },
  { value: 'lost', label: 'Lost', disabled: true },
];

/**
 * Aspects for the specimen toggle group: more than its limit shows.
 *
 * @constant SPECIMEN_ASPECTS
 * @type {readonly ToggleItem[]}
 */
export const SPECIMEN_ASPECTS: readonly ToggleItem[] = [
  { value: 'fire', label: 'Fire' },
  { value: 'frost', label: 'Frost' },
  { value: 'storm', label: 'Storm' },
  { value: 'stone', label: 'Stone' },
  { value: 'tide', label: 'Tide' },
  { value: 'void', label: 'Void', disabled: true },
  { value: 'bloom', label: 'Bloom' },
];

/**
 * Tools for the specimen single-press toggle group.
 *
 * @constant SPECIMEN_TOOLS
 * @type {readonly ToggleItem[]}
 */
export const SPECIMEN_TOOLS: readonly ToggleItem[] = [
  { value: 'move', label: 'Move', icon: 'plus' },
  { value: 'erase', label: 'Erase', icon: 'x' },
  { value: 'pin', label: 'Pin', icon: 'pin' },
];

/**
 * Sections for the specimen accordions.
 *
 * @constant SPECIMEN_ACCORDION
 * @type {readonly AccordionItem[]}
 */
export const SPECIMEN_ACCORDION: readonly AccordionItem[] = [
  { value: 'senses', title: 'Senses' },
  { value: 'actions', title: 'Actions' },
  { value: 'lair', title: 'Lair actions', disabled: true },
];

/**
 * Panel text per accordion section.
 *
 * @constant SPECIMEN_ACCORDION_TEXT
 * @type {Readonly<Record<string, string>>}
 */
export const SPECIMEN_ACCORDION_TEXT: Readonly<Record<string, string>> = {
  senses: 'Blindsight 12 stride, Fold-sense 6 stride.',
  actions: 'Bite. Pounce. Howl that carries across the Fold.',
  lair: 'The lair is quiet.',
};
