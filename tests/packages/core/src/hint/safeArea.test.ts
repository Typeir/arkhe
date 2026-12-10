import {
  boxCorners,
  convexHull,
  safePolygon,
  withinPolygon,
} from '@arkhe/core';
import { describe, expect, it } from 'vitest';

const TRIGGER = { x: 0, y: 0, width: 100, height: 20 };
const PANEL = { x: 150, y: 60, width: 80, height: 80 };

describe('boxCorners', () => {
  it('lists the corners from the top left around', () => {
    expect(boxCorners(TRIGGER)).toEqual([
      { x: 0, y: 0 },
      { x: 100, y: 0 },
      { x: 100, y: 20 },
      { x: 0, y: 20 },
    ]);
  });
});

describe('convexHull', () => {
  it('drops repeated points and points on a straight edge', () => {
    const hull = convexHull([
      { x: 0, y: 0 },
      { x: 5, y: 0 },
      { x: 10, y: 0 },
      { x: 10, y: 10 },
      { x: 0, y: 10 },
      { x: 0, y: 0 },
      { x: 5, y: 5 },
    ]);
    expect(hull).toHaveLength(4);
    expect(hull).toEqual(
      expect.arrayContaining([
        { x: 0, y: 0 },
        { x: 10, y: 0 },
        { x: 10, y: 10 },
        { x: 0, y: 10 },
      ]),
    );
  });

  it('returns a point or a line as it is', () => {
    expect(
      convexHull([
        { x: 3, y: 3 },
        { x: 3, y: 3 },
      ]),
    ).toEqual([{ x: 3, y: 3 }]);
    expect(
      convexHull([
        { x: 0, y: 0 },
        { x: 4, y: 4 },
        { x: 2, y: 2 },
      ]),
    ).toEqual([
      { x: 0, y: 0 },
      { x: 4, y: 4 },
    ]);
  });

  it('walks the corners in order around the hull', () => {
    const hull = convexHull([...boxCorners(TRIGGER), ...boxCorners(PANEL)]);
    const inner = { x: 125, y: 40 };
    expect(withinPolygon(hull, inner)).toBe(true);
    expect(withinPolygon([...hull].reverse(), inner)).toBe(true);
  });
});

describe('safePolygon', () => {
  it('is a rectangle for boxes that line up', () => {
    const below = { x: 0, y: 30, width: 100, height: 200 };
    expect(safePolygon(TRIGGER, below)).toHaveLength(4);
  });

  it('is a hexagon for boxes that sit diagonally', () => {
    const polygon = safePolygon(TRIGGER, PANEL);
    expect(polygon).toHaveLength(6);
    expect(polygon).toEqual(
      expect.arrayContaining([
        { x: 0, y: 0 },
        { x: 100, y: 0 },
        { x: 230, y: 60 },
        { x: 230, y: 140 },
        { x: 150, y: 140 },
        { x: 0, y: 20 },
      ]),
    );
  });

  it('is an octagon for boxes that cross', () => {
    const wide = { x: 0, y: 40, width: 120, height: 20 };
    const tall = { x: 50, y: 0, width: 20, height: 100 };
    expect(safePolygon(wide, tall)).toHaveLength(8);
  });

  it('is a pentagon for a point and a box', () => {
    const pointer = { x: 0, y: 100, width: 0, height: 0 };
    expect(safePolygon(pointer, PANEL)).toHaveLength(5);
  });

  it('does not depend on the order of the boxes', () => {
    expect(safePolygon(PANEL, TRIGGER)).toEqual(safePolygon(TRIGGER, PANEL));
  });
});

describe('withinPolygon', () => {
  const polygon = safePolygon(TRIGGER, PANEL);

  it('holds both boxes and the way between them', () => {
    expect(withinPolygon(polygon, { x: 50, y: 10 })).toBe(true);
    expect(withinPolygon(polygon, { x: 200, y: 100 })).toBe(true);
    expect(withinPolygon(polygon, { x: 125, y: 40 })).toBe(true);
  });

  it('includes the edges', () => {
    expect(withinPolygon(polygon, { x: 0, y: 0 })).toBe(true);
    expect(withinPolygon(polygon, { x: 50, y: 0 })).toBe(true);
    expect(withinPolygon(polygon, { x: 230, y: 100 })).toBe(true);
  });

  it('leaves out the corners the boxes do not reach', () => {
    expect(withinPolygon(polygon, { x: 200, y: 10 })).toBe(false);
    expect(withinPolygon(polygon, { x: 20, y: 120 })).toBe(false);
    expect(withinPolygon(polygon, { x: -1, y: 10 })).toBe(false);
  });

  it('is false for fewer than three corners', () => {
    expect(withinPolygon([], { x: 0, y: 0 })).toBe(false);
    expect(
      withinPolygon(
        [
          { x: 0, y: 0 },
          { x: 4, y: 4 },
        ],
        { x: 2, y: 2 },
      ),
    ).toBe(false);
  });
});
