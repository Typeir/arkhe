/**
 * @fileoverview A page of SVG marks served by one attached `TipDelegate`,
 * with the pointer, focus, key and tap events the delegate listens for.
 * Shared by the delegate's unit tests; needs jsdom and fake timers.
 *
 * @module tests/fixtures/tipPage
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */

import {
  richTipAttrs,
  richTipElementAttrs,
  tipAttrs,
  TipDelegate,
} from '@arkhe/core';
import { afterEach, beforeEach, vi } from 'vitest';
import { installPopover, resetPopovers } from './popover';

/**
 * SVG namespace.
 *
 * @constant SVG
 * @type {string}
 */
const SVG = 'http://www.w3.org/2000/svg';

/**
 * Elements of the page, and the delegate serving it.
 *
 * @interface TipPage
 * @property {SVGGElement} iron - Focusable plain mark with a two-line tip.
 * @property {SVGRectElement} bar - Child shape of `iron`.
 * @property {SVGRectElement} tin - Plain mark with a one-line tip.
 * @property {SVGRectElement} band - Mark whose tip is rich.
 * @property {HTMLDivElement} rich - The band's rich tip element.
 * @property {HTMLSpanElement} anchor - Proxy anchor.
 * @property {HTMLDivElement} tip - Shared plain tip.
 * @property {HTMLParagraphElement} outside - Element outside every mark.
 * @property {TipDelegate} delegate - Delegate.
 * @property {() => void} stop - Detaches the delegate.
 */
export interface TipPage {
  readonly iron: SVGGElement;
  readonly bar: SVGRectElement;
  readonly tin: SVGRectElement;
  readonly band: SVGRectElement;
  readonly rich: HTMLDivElement;
  readonly anchor: HTMLSpanElement;
  readonly tip: HTMLDivElement;
  readonly outside: HTMLParagraphElement;
  readonly delegate: TipDelegate;
  readonly stop: () => void;
}

/**
 * Sets every entry of `record` as an attribute of `element`.
 *
 * @function attrs
 * @param {T} element - Element.
 * @param {object} record - Attributes.
 * @returns {T} The element.
 */
export function attrs<T extends Element>(element: T, record: object): T {
  for (const [name, value] of Object.entries(record)) {
    element.setAttribute(name, String(value));
  }
  return element;
}

/**
 * Dispatches a pointer-like event carrying `pointerType`.
 *
 * @function pointer
 * @param {string} type - Event type.
 * @param {EventTarget} target - Target.
 * @param {{ pointerType?: string, relatedTarget?: EventTarget | null }} [init] - Pointer type, `mouse` by default, and related target.
 * @returns {void}
 */
export function pointer(
  type: string,
  target: EventTarget,
  init: { pointerType?: string; relatedTarget?: EventTarget | null } = {},
): void {
  const event = new MouseEvent(type, {
    bubbles: true,
    cancelable: true,
    composed: true,
    relatedTarget: init.relatedTarget ?? null,
  });
  Object.defineProperty(event, 'pointerType', {
    value: init.pointerType ?? 'mouse',
  });
  target.dispatchEvent(event);
}

/**
 * Dispatches a bubbling focus event.
 *
 * @function focus
 * @param {'focusin' | 'focusout'} type - Event type.
 * @param {Element} target - Target.
 * @param {Element} [to] - Related target.
 * @returns {void}
 */
export function focus(
  type: 'focusin' | 'focusout',
  target: Element,
  to?: Element,
): void {
  target.dispatchEvent(
    new FocusEvent(type, { bubbles: true, relatedTarget: to ?? null }),
  );
}

/**
 * Presses Escape in the page body.
 *
 * @function escape
 * @returns {KeyboardEvent} The dispatched event.
 */
export function escape(): KeyboardEvent {
  const event = new KeyboardEvent('keydown', {
    key: 'Escape',
    bubbles: true,
    cancelable: true,
  });
  document.body.dispatchEvent(event);
  return event;
}

/**
 * Taps `target` with a finger: over, down, out, click.
 *
 * @function tapOn
 * @param {Element} target - Target.
 * @returns {void}
 */
export function tapOn(target: Element): void {
  pointer('pointerover', target, { pointerType: 'touch' });
  pointer('pointerdown', target, { pointerType: 'touch' });
  pointer('pointerout', target, { pointerType: 'touch' });
  pointer('click', target, { pointerType: 'touch' });
}

/**
 * Builds the page and attaches a delegate with Tooltip's delays.
 *
 * @function page
 * @returns {TipPage} Page.
 */
function page(): TipPage {
  document.body.innerHTML = '';
  const svg = document.createElementNS(SVG, 'svg');
  const iron = attrs(document.createElementNS(SVG, 'g'), {
    ...tipAttrs('Iron\n12 units'),
    tabindex: 0,
  });
  const bar = document.createElementNS(SVG, 'rect');
  iron.append(bar);
  const tin = attrs(document.createElementNS(SVG, 'rect'), tipAttrs('Tin'));
  const band = attrs(
    document.createElementNS(SVG, 'rect'),
    richTipAttrs('band'),
  );
  svg.append(iron, tin, band);
  const rich = attrs(
    document.createElement('div'),
    richTipElementAttrs('band'),
  );
  rich.textContent = 'Usual range';
  const anchor = document.createElement('span');
  const tip = attrs(document.createElement('div'), {
    id: 'shared',
    popover: 'hint',
    role: 'tooltip',
  });
  const outside = document.createElement('p');
  document.body.append(svg, rich, anchor, tip, outside);
  const delegate = new TipDelegate({
    getRootNode: () => document,
    tip: () => tip,
    anchor: () => anchor,
    placement: 'top',
    openDelay: 400,
    closeDelay: 150,
  });
  const stop = delegate.attach();
  return { iron, bar, tin, band, rich, anchor, tip, outside, delegate, stop };
}

/**
 * Registers fake timers and cleanup for the calling test file, and returns
 * the page builder.
 *
 * @function useTipPage
 * @returns {() => TipPage} Builds a page, detached after each test.
 */
export function useTipPage(): () => TipPage {
  installPopover();
  let stops: (() => void)[] = [];
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    for (const stop of stops) stop();
    stops = [];
    resetPopovers();
    vi.useRealTimers();
  });
  return () => {
    const made = page();
    stops.push(made.stop);
    return made;
  };
}
