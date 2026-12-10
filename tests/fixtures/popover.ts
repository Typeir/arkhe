/**
 * @fileoverview The Popover API as far as delegated tips use it, for jsdom
 * 30, which has none: `showPopover` and `hidePopover`, a synchronous
 * `beforetoggle` with its states, and a shown hint closing the other shown
 * hints, as Chromium does. Open state is read through `isPopoverOpen`,
 * since jsdom cannot match `:popover-open`.
 *
 * @module tests/fixtures/popover
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */

/**
 * Popovers shown now.
 *
 * @constant shown
 * @type {Set<HTMLElement>}
 */
const shown = new Set<HTMLElement>();

/**
 * Whether `element` is a shown popover.
 *
 * @function isPopoverOpen
 * @param {Element | null} element - Element.
 * @returns {boolean} Shown.
 */
export function isPopoverOpen(element: Element | null): boolean {
  return element !== null && shown.has(element as HTMLElement);
}

/**
 * Fires `beforetoggle` on `element`, then records its new state.
 *
 * @function toggle
 * @param {HTMLElement} element - Popover.
 * @param {'open' | 'closed'} next - New state.
 * @returns {void}
 */
function toggle(element: HTMLElement, next: 'open' | 'closed'): void {
  const event = new Event('beforetoggle');
  Object.defineProperties(event, {
    newState: { value: next },
    oldState: { value: next === 'open' ? 'closed' : 'open' },
  });
  element.dispatchEvent(event);
  if (next === 'open') shown.add(element);
  else shown.delete(element);
}

/**
 * Shows a popover; a hint closes the other shown hints first.
 *
 * @function show
 * @param {HTMLElement} element - Popover.
 * @returns {void}
 * @throws {DOMException} When it is no popover or not in the document.
 */
function show(element: HTMLElement): void {
  if (!element.hasAttribute('popover') || !element.isConnected) {
    throw new DOMException('Not a connected popover', 'NotSupportedError');
  }
  if (shown.has(element)) return;
  if (element.getAttribute('popover') === 'hint') {
    for (const other of [...shown]) {
      if (other.getAttribute('popover') === 'hint') toggle(other, 'closed');
    }
  }
  toggle(element, 'open');
}

/**
 * Gives jsdom's `HTMLElement` the popover methods, once.
 *
 * @function installPopover
 * @returns {void}
 */
export function installPopover(): void {
  const proto = HTMLElement.prototype as Partial<HTMLElement>;
  if (typeof proto.showPopover === 'function') return;
  Object.assign(HTMLElement.prototype, {
    showPopover(this: HTMLElement) {
      show(this);
    },
    hidePopover(this: HTMLElement) {
      if (shown.has(this)) toggle(this, 'closed');
    },
  });
}

/**
 * Forgets every shown popover, between tests.
 *
 * @function resetPopovers
 * @returns {void}
 */
export function resetPopovers(): void {
  shown.clear();
}
