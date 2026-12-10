import { Separator } from '@arkhe/react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

const bounds = { defaultValue: 240, min: 120, max: 480 } as const;

describe('Separator', () => {
  it('is a focusable window splitter naming its pane and size', () => {
    render(<Separator label='Resize layers' controls='layers' {...bounds} />);
    const bar = screen.getByRole('separator', { name: 'Resize layers' });
    expect(bar).toHaveClass('arkhe');
    expect(bar).toHaveAttribute('tabindex', '0');
    expect(bar).toHaveAttribute('aria-orientation', 'vertical');
    expect(bar).toHaveAttribute('aria-valuenow', '240');
    expect(bar).toHaveAttribute('aria-valuemin', '120');
    expect(bar).toHaveAttribute('aria-valuemax', '480');
    expect(bar).toHaveAttribute('aria-controls', 'layers');
    const grip = bar.querySelector('[data-part="grip"]') as HTMLElement;
    expect(grip).toHaveAttribute('aria-hidden', 'true');
    expect(grip.children).toHaveLength(3);
  });

  it('clamps a default outside the bounds', () => {
    render(<Separator label='Resize' defaultValue={900} min={120} max={480} />);
    expect(screen.getByRole('separator')).toHaveAttribute(
      'aria-valuenow',
      '480',
    );
  });

  it('steps with the arrow keys, reporting change and commit', async () => {
    const onValueChange = vi.fn();
    const onValueCommit = vi.fn();
    render(
      <Separator
        label='Resize'
        onValueChange={onValueChange}
        onValueCommit={onValueCommit}
        {...bounds}
      />,
    );
    const bar = screen.getByRole('separator');
    bar.focus();
    await userEvent.keyboard('{ArrowRight}{Shift>}{ArrowLeft}{/Shift}{End}');
    expect(bar).toHaveAttribute('aria-valuenow', '480');
    expect(onValueChange.mock.calls).toEqual([[256], [192], [480]]);
    expect(onValueCommit.mock.calls).toEqual([[256], [192], [480]]);
    await userEvent.keyboard('{End}');
    expect(onValueChange).toHaveBeenCalledTimes(3);
    expect(onValueCommit).toHaveBeenCalledTimes(4);
  });

  it('drags with the pointer and commits on release', () => {
    const onValueChange = vi.fn();
    const onValueCommit = vi.fn();
    render(
      <Separator
        label='Resize'
        reverse
        onValueChange={onValueChange}
        onValueCommit={onValueCommit}
        {...bounds}
      />,
    );
    const bar = screen.getByRole('separator');
    fireEvent.pointerDown(bar, { button: 0, pointerId: 1, clientX: 400 });
    expect(bar).toHaveAttribute('data-dragging', '');
    fireEvent.pointerMove(bar, { pointerId: 1, clientX: 360 });
    expect(bar).toHaveAttribute('aria-valuenow', '280');
    fireEvent.pointerUp(bar, { pointerId: 1, clientX: 360 });
    expect(bar).not.toHaveAttribute('data-dragging');
    expect(onValueChange.mock.calls).toEqual([[280]]);
    expect(onValueCommit.mock.calls).toEqual([[280]]);
  });

  it('resets on a double-click and on Enter', async () => {
    render(<Separator label='Resize' {...bounds} />);
    const bar = screen.getByRole('separator');
    bar.focus();
    await userEvent.keyboard('{Home}');
    expect(bar).toHaveAttribute('aria-valuenow', '120');
    await userEvent.dblClick(bar);
    expect(bar).toHaveAttribute('aria-valuenow', '240');
    await userEvent.keyboard('{End}{Enter}');
    expect(bar).toHaveAttribute('aria-valuenow', '240');
  });

  it('follows the host while controlled', async () => {
    const Host = ({ hold }: { readonly hold: boolean }) => {
      const [size, setSize] = useState(200);
      return (
        <Separator
          label='Resize'
          orientation='horizontal'
          value={size}
          onValueChange={hold ? undefined : setSize}
          {...bounds}
        />
      );
    };
    const { rerender } = render(<Host hold />);
    const bar = screen.getByRole('separator');
    expect(bar).toHaveAttribute('aria-orientation', 'horizontal');
    bar.focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(bar).toHaveAttribute('aria-valuenow', '200');
    rerender(<Host hold={false} />);
    await userEvent.keyboard('{ArrowDown}{ArrowRight}');
    expect(bar).toHaveAttribute('aria-valuenow', '216');
  });
});
