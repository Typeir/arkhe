// @vitest-environment jsdom
import {
  dialogMachineProps,
  FocusReturn,
  hideShadowSiblings,
  watchCloseRequest,
} from '@arkhe/core';
import { liveWatcher, stubCloseWatcher } from '@tests/fixtures/closeWatcher';
import { afterEach, describe, expect, it, vi } from 'vitest';

const base = {
  id: 'd',
  onOpenChange: () => undefined,
  getRootNode: () => ({}) as Document,
};

describe('dialogMachineProps', () => {
  it('stays closed until ready', () => {
    expect(dialogMachineProps({ ...base, open: true, ready: false }).open).toBe(
      false,
    );
    expect(dialogMachineProps({ ...base, open: true }).open).toBe(true);
  });

  it('passes the open focus target only when set', () => {
    const target = () => null;
    expect(dialogMachineProps({ ...base, open: false })).not.toHaveProperty(
      'initialFocusEl',
    );
    expect(
      dialogMachineProps({ ...base, open: false, initialFocus: target })
        .initialFocusEl,
    ).toBe(target);
  });

  it('passes the role only when set', () => {
    expect(dialogMachineProps({ ...base, open: false })).not.toHaveProperty(
      'role',
    );
    expect(
      dialogMachineProps({ ...base, open: false, role: 'alertdialog' }).role,
    ).toBe('alertdialog');
  });

  it('reports plain open state', () => {
    const onOpenChange = vi.fn();
    dialogMachineProps({ ...base, open: false, onOpenChange }).onOpenChange({
      open: true,
    });
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it('reads the root only on the opening edge, never while closed or not ready', () => {
    const getRootNode = vi.fn((): Document => {
      throw new ReferenceError('document is not defined');
    });
    const focusReturn = new FocusReturn();
    const props = (open: boolean, ready?: boolean) =>
      dialogMachineProps({ ...base, getRootNode, focusReturn, open, ready });
    expect(props(false).open).toBe(false);
    expect(props(true, false).open).toBe(false);
    expect(getRootNode).not.toHaveBeenCalled();
    expect(() => props(true)).toThrow(ReferenceError);
    expect(getRootNode).toHaveBeenCalledTimes(1);
  });

  it('returns focus to finalFocus first, then to the remembered neighbour', () => {
    const picked = document.createElement('button');
    const near = document.createElement('button');
    const focusReturn = new FocusReturn();
    const target = vi.spyOn(focusReturn, 'target').mockReturnValue(near);
    const track = vi.spyOn(focusReturn, 'track');
    const props = (finalFocus?: () => HTMLElement | null) =>
      dialogMachineProps({ ...base, open: true, finalFocus, focusReturn });
    expect(props(() => picked).finalFocusEl?.()).toBe(picked);
    expect(props(() => null).finalFocusEl?.()).toBe(near);
    target.mockReturnValue(null);
    expect(props().finalFocusEl?.()).toBeNull();
    expect(track).toHaveBeenCalledWith(true, expect.anything());
    expect(dialogMachineProps({ ...base, open: false })).not.toHaveProperty(
      'finalFocusEl',
    );
  });
});

describe('hideShadowSiblings', () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  function shadowTree() {
    document.body.innerHTML = '<main id="page"></main>';
    const host = document.createElement('div');
    document.body.append(host);
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML =
      '<style></style><nav id="nav"></nav><div aria-live="polite" id="live"></div>' +
      '<div id="portal"><aside id="other"></aside><div id="content"></div></div>';
    const byId = (id: string): Element => {
      const node = shadow.getElementById(id) ?? document.getElementById(id);
      if (!node) throw new Error(`No #${id}`);
      return node;
    };
    return { byId };
  }

  it('hides every shadow-root sibling on the path, then restores them', () => {
    const { byId } = shadowTree();
    byId('other').setAttribute('aria-hidden', 'true');
    const restore = hideShadowSiblings(byId('content'));
    expect(byId('nav').getAttribute('aria-hidden')).toBe('true');
    expect(byId('other').getAttribute('aria-hidden')).toBe('true');
    expect(byId('portal').hasAttribute('aria-hidden')).toBe(false);
    expect(byId('live').hasAttribute('aria-hidden')).toBe(false);
    expect(byId('page').hasAttribute('aria-hidden')).toBe(false);
    restore();
    expect(byId('nav').hasAttribute('aria-hidden')).toBe(false);
    expect(byId('other').getAttribute('aria-hidden')).toBe('true');
  });

  it('leaves the light DOM to Zag', () => {
    const nav = document.createElement('nav');
    const content = document.createElement('div');
    document.body.append(nav, content);
    hideShadowSiblings(content)();
    expect(nav.hasAttribute('aria-hidden')).toBe(false);
  });
});

describe('watchCloseRequest', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('hears the platform close request until stopped', () => {
    stubCloseWatcher();
    const onClose = vi.fn();
    const stop = watchCloseRequest(document, onClose);
    liveWatcher()?.requestClose();
    expect(onClose).toHaveBeenCalledOnce();
    stop();
    expect(liveWatcher()).toBeUndefined();
  });

  it('does nothing where the window has no CloseWatcher', () => {
    vi.stubGlobal('CloseWatcher', undefined);
    expect(() => watchCloseRequest(document, () => undefined)()).not.toThrow();
  });
});
