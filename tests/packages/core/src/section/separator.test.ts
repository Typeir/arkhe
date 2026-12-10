// @vitest-environment jsdom
import {
  clampSize,
  SEPARATOR_SHIFT,
  SEPARATOR_STEP,
  separatorAttrs,
  SeparatorDrag,
  separatorKey,
  type SeparatorRules,
} from '@arkhe/core';
import { afterEach, describe, expect, it } from 'vitest';

const RULES: SeparatorRules = {
  min: 100,
  max: 400,
  defaultValue: 240,
  step: SEPARATOR_STEP,
  orientation: 'vertical',
  reverse: false,
};

function setUp(rules: SeparatorRules = RULES, start = rules.defaultValue) {
  document.body.innerHTML = '<div id="bar" tabindex="0"></div>';
  const bar = document.getElementById('bar') as HTMLElement;
  let value = start;
  const seen = { changes: [] as number[], commits: [] as number[] };
  const drag = new SeparatorDrag({
    bar: () => bar,
    value: () => value,
    rules: () => rules,
    change: (next) => {
      value = next;
      seen.changes.push(next);
    },
    commit: (next) => {
      seen.commits.push(next);
    },
  });
  const stop = drag.attach();
  return { bar, seen, stop, value: () => value };
}

function pointer(
  target: EventTarget,
  type: string,
  at: { x?: number; y?: number },
  init: PointerEventInit = {},
) {
  const event = new PointerEvent(type, {
    bubbles: true,
    cancelable: true,
    button: 0,
    pointerId: 1,
    clientX: at.x ?? 0,
    clientY: at.y ?? 0,
    ...init,
  });
  target.dispatchEvent(event);
  return event;
}

function key(target: EventTarget, name: string, shiftKey = false) {
  const event = new KeyboardEvent('keydown', {
    key: name,
    shiftKey,
    bubbles: true,
    cancelable: true,
  });
  target.dispatchEvent(event);
  return event;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('clampSize', () => {
  it('holds a size inside its bounds, in whole pixels', () => {
    expect(clampSize(50, 100, 400)).toBe(100);
    expect(clampSize(500, 100, 400)).toBe(400);
    expect(clampSize(240.6, 100, 400)).toBe(241);
  });
});

describe('separatorAttrs', () => {
  it('describes a window splitter and the pane it resizes', () => {
    expect(separatorAttrs(240, RULES, 'Resize layers', 'layers')).toEqual({
      role: 'separator',
      'aria-orientation': 'vertical',
      'aria-valuenow': 240,
      'aria-valuemin': 100,
      'aria-valuemax': 400,
      'aria-label': 'Resize layers',
      'aria-controls': 'layers',
      'data-orientation': 'vertical',
    });
  });
});

describe('separatorKey', () => {
  const press = (name: string, shift = false, sign: 1 | -1 = 1) =>
    separatorKey({ key: name, shift, sign }, 240, RULES);

  it('steps along the travel, further with Shift', () => {
    expect(press('ArrowRight')).toBe(240 + SEPARATOR_STEP);
    expect(press('ArrowLeft')).toBe(240 - SEPARATOR_STEP);
    expect(press('ArrowRight', true)).toBe(
      240 + SEPARATOR_STEP * SEPARATOR_SHIFT,
    );
  });

  it('turns the arrows round for a pane on the far side', () => {
    expect(press('ArrowRight', false, -1)).toBe(240 - SEPARATOR_STEP);
  });

  it('goes to the bounds and back to the default', () => {
    expect(press('Home')).toBe(100);
    expect(press('End')).toBe(400);
    expect(
      separatorKey({ key: 'Enter', shift: false, sign: 1 }, 300, RULES),
    ).toBe(240);
  });

  it('leaves other keys and the cross-axis arrows alone', () => {
    expect(press('ArrowUp')).toBeNull();
    expect(press('a')).toBeNull();
    const flat: SeparatorRules = { ...RULES, orientation: 'horizontal' };
    const down = { key: 'ArrowDown', shift: false, sign: 1 } as const;
    expect(separatorKey(down, 240, flat)).toBe(240 + SEPARATOR_STEP);
    expect(separatorKey({ ...down, key: 'ArrowRight' }, 240, flat)).toBeNull();
  });

  it('clamps a step at the bounds', () => {
    expect(
      separatorKey({ key: 'ArrowRight', shift: true, sign: 1 }, 390, RULES),
    ).toBe(400);
  });
});

describe('SeparatorDrag', () => {
  it('follows the pressing pointer and commits once on release', () => {
    const { bar, seen } = setUp();
    const down = pointer(bar, 'pointerdown', { x: 500 });
    expect(down.defaultPrevented).toBe(true);
    expect(bar.hasAttribute('data-dragging')).toBe(true);
    pointer(bar, 'pointermove', { x: 530 });
    pointer(bar, 'pointermove', { x: 530 });
    pointer(bar, 'pointermove', { x: 460 });
    pointer(bar, 'pointerup', { x: 460 });
    pointer(bar, 'lostpointercapture', { x: 460 });
    expect(seen.changes).toEqual([270, 200]);
    expect(seen.commits).toEqual([200]);
    expect(bar.hasAttribute('data-dragging')).toBe(false);
  });

  it('clamps the drag to the bounds', () => {
    const { bar, seen } = setUp();
    pointer(bar, 'pointerdown', { x: 500 });
    pointer(bar, 'pointermove', { x: 900 });
    pointer(bar, 'pointermove', { x: 0 });
    pointer(bar, 'pointercancel', {});
    expect(seen.changes).toEqual([400, 100]);
    expect(seen.commits).toEqual([100]);
  });

  it('ignores other buttons, other pointers and moves without a press', () => {
    const { bar, seen } = setUp();
    pointer(bar, 'pointermove', { x: 900 });
    pointer(bar, 'pointerdown', { x: 500 }, { button: 2 });
    pointer(bar, 'pointermove', { x: 900 });
    pointer(bar, 'pointerdown', { x: 500 });
    pointer(bar, 'pointermove', { x: 900 }, { pointerId: 2 });
    pointer(bar, 'pointerup', {});
    expect(seen.changes).toEqual([]);
    expect(seen.commits).toEqual([240]);
  });

  it('reads travel upwards and reversed for a pane below a flat bar', () => {
    const { bar, seen } = setUp({
      ...RULES,
      orientation: 'horizontal',
      reverse: true,
    });
    pointer(bar, 'pointerdown', { y: 300 });
    pointer(bar, 'pointermove', { x: 999, y: 260 });
    pointer(bar, 'pointerup', {});
    expect(seen.changes).toEqual([280]);
  });

  it('mirrors a vertical bar on a right-to-left line', () => {
    const { bar, seen } = setUp();
    bar.style.direction = 'rtl';
    pointer(bar, 'pointerdown', { x: 500 });
    pointer(bar, 'pointermove', { x: 530 });
    pointer(bar, 'pointerup', {});
    key(bar, 'ArrowRight');
    expect(seen.changes).toEqual([210, 210 - SEPARATOR_STEP]);
  });

  it('steps from the keyboard and commits each press', () => {
    const { bar, seen } = setUp();
    expect(key(bar, 'ArrowRight').defaultPrevented).toBe(true);
    key(bar, 'End');
    key(bar, 'End');
    expect(key(bar, 'Tab').defaultPrevented).toBe(false);
    expect(seen.changes).toEqual([240 + SEPARATOR_STEP, 400]);
    expect(seen.commits).toEqual([240 + SEPARATOR_STEP, 400, 400]);
  });

  it('resets on Enter and on a double-click', () => {
    const { bar, seen } = setUp(RULES, 300);
    key(bar, 'Enter');
    key(bar, 'Home');
    bar.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    expect(seen.changes).toEqual([240, 100, 240]);
    expect(seen.commits).toEqual([240, 100, 240]);
  });

  it('stops listening, ending a press in flight', () => {
    const { bar, seen, stop } = setUp();
    pointer(bar, 'pointerdown', { x: 500 });
    pointer(bar, 'pointermove', { x: 520 });
    stop();
    pointer(bar, 'pointermove', { x: 600 });
    key(bar, 'End');
    expect(seen.changes).toEqual([260]);
    expect(seen.commits).toEqual([260]);
    expect(bar.hasAttribute('data-dragging')).toBe(false);
  });

  it('attaches to nothing when the bar is missing', () => {
    const drag = new SeparatorDrag({
      bar: () => null,
      value: () => 0,
      rules: () => RULES,
      change: () => undefined,
      commit: () => undefined,
    });
    expect(drag.attach()()).toBeUndefined();
  });
});
