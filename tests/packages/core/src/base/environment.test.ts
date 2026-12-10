// @vitest-environment jsdom
import {
  createEnvironment,
  DEFAULT_ENVIRONMENT,
  documentOf,
} from '@arkhe/core';
import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('documentOf', () => {
  it('returns a document as is and a shadow root its owner', () => {
    const host = document.createElement('div');
    const shadow = host.attachShadow({ mode: 'open' });
    expect(documentOf(document)).toBe(document);
    expect(documentOf(shadow)).toBe(document);
  });
});

describe('createEnvironment', () => {
  it('defaults to the main document and its body', () => {
    expect(DEFAULT_ENVIRONMENT.getRootNode()).toBe(document);
    expect(DEFAULT_ENVIRONMENT.container()).toBe(document.body);
  });

  it('portals into the root node own document', () => {
    const other = document.implementation.createHTMLDocument('pop-out');
    const env = createEnvironment({ rootNode: () => other });
    expect(env.container()).toBe(other.body);
  });

  it('takes a container element', () => {
    const box = document.createElement('div');
    expect(createEnvironment({ container: box }).container()).toBe(box);
  });

  it('names Arkhé and the cause when the root is read with no document', () => {
    vi.stubGlobal('window', undefined);
    expect(() => DEFAULT_ENVIRONMENT.getRootNode()).toThrow(
      /^Arkhé: getRootNode\(\) ran with no document, as in server rendering/,
    );
  });
});
