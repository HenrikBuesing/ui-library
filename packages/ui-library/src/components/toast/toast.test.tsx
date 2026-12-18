import {fireEvent, render, renderHook, screen, within} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, test, vi} from 'vitest';
import {ToastProvider, useToastContext} from './toaster';
import {fadeDuration, type ToastRef} from './types';
import {act, createRef} from 'react';
import {Toast} from './toast';

describe('toaster', () => {
  test('should generate toaster', () => {
    const {container} = render(<ToastProvider><div>Test</div></ToastProvider>);
    
    const wrapper = container.getElementsByClassName('toaster')[0];
    expect(wrapper).toBeDefined();
    expect(wrapper.children.length).toEqual(0);
  });
  
  test('should throw error', () => {
    expect(() => render(<ErrorTest />)).
    toThrow('You must wrap your component tree with <ToastProvider> in order to use the queueToast function.');
  });

  test('should render a toast when queueToast is triggered', () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    const button = screen.getByText('Show Toast');

    act(() => {
      fireEvent.click(button);
    });

    expect(screen.getByText('Toast message')).toBeDefined();
  });

  test('should apply correct alignment classes', () => {
    const { container } = render(
      <ToastProvider alignment={{horizontal: 'center', vertical: 'top'}}>
        <div>Test</div>
      </ToastProvider>
    );

    const wrapper = container.getElementsByClassName('toaster')[0];
    expect(wrapper.className).toContain('centerX');
    expect(wrapper.className).toContain('top');
  });
});

describe('toast lifecycle', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  function advanceTime(ms: number) {
    act(() => {vi.advanceTimersByTime(ms)});
  }

  test('removes an expired toast after its exit animation and keeps persistent toasts', () => {
    const closeCallback = vi.fn();
    const {result} = renderHook(() => useToastContext(), {
      wrapper: ({children}) => <ToastProvider timeout={1000} dismissible>{children}</ToastProvider>,
    });

    act(() => {
      result.current.queueToast('Expires', {closeCallback});
      result.current.queueToast('Stays', {timeout: 'persistent'});
    });

    advanceTime(1000 + fadeDuration - 1);
    expect(screen.getByText('Expires')).toBeTruthy();
    expect(closeCallback).not.toHaveBeenCalled();

    advanceTime(1);
    expect(screen.queryByText('Expires')).toBeNull();
    expect(closeCallback).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('status').textContent).toBe('Stays');

    fireEvent.click(within(screen.getByRole('status')).getByRole('button'));
    advanceTime(fadeDuration);
    expect(screen.queryByRole('status')).toBeNull();
  });

  test('replaces the oldest toast after it fades when the queue reaches its limit', () => {
    const {result} = renderHook(() => useToastContext(), {
      wrapper: ({children}) => <ToastProvider limit={2} timeout={'persistent'}>{children}</ToastProvider>,
    });

    act(() => {
      result.current.queueToast('First');
      result.current.queueToast('Second');
    });
    act(() => {result.current.queueToast('Third')});

    expect(screen.getAllByRole('status').map(toast => toast.textContent)).toEqual(['First', 'Second']);

    advanceTime(fadeDuration);

    expect(screen.getAllByRole('status').map(toast => toast.textContent)).toEqual(['Second', 'Third']);
  });

  test('shows only the newest replacement when three toasts are queued quickly at limit one', () => {
    const {result} = renderHook(() => useToastContext(), {
      wrapper: ({children}) => <ToastProvider limit={1} timeout={'persistent'}>{children}</ToastProvider>,
    });
    const firstClosed = vi.fn();

    act(() => {result.current.queueToast('First', {closeCallback: firstClosed})});
    advanceTime(0);
    act(() => {result.current.queueToast('Second')});
    act(() => {result.current.queueToast('Third')});

    advanceTime(fadeDuration - 1);
    expect(screen.getByRole('status').textContent).toBe('First');

    advanceTime(1);
    expect(screen.getByRole('status').textContent).toBe('Third');
    expect(firstClosed).toHaveBeenCalledTimes(1);

    act(() => {result.current.closeToast()});
    advanceTime(fadeDuration);
    expect(screen.queryByRole('status')).toBeNull();

    act(() => {result.current.queueToast('Fourth')});
    expect(screen.getByRole('status').textContent).toBe('Fourth');
  });

  test('keeps the display limit when all three toasts are queued in one update', () => {
    const {result} = renderHook(() => useToastContext(), {
      wrapper: ({children}) => <ToastProvider limit={1} timeout={'persistent'}>{children}</ToastProvider>,
    });

    act(() => {
      result.current.queueToast('First');
      result.current.queueToast('Second');
      result.current.queueToast('Third');
    });

    expect(screen.getByRole('status').textContent).toBe('First');

    advanceTime(fadeDuration);
    expect(screen.getByRole('status').textContent).toBe('Third');
  });

  test('falls back to one visible toast when the limit is NaN', () => {
    const {result} = renderHook(() => useToastContext(), {
      wrapper: ({children}) => <ToastProvider limit={NaN} timeout={'persistent'}>{children}</ToastProvider>,
    });

    act(() => {
      result.current.queueToast('First');
      result.current.queueToast('Second');
    });

    expect(screen.getByRole('status').textContent).toBe('First');
    advanceTime(fadeDuration);
    expect(screen.getByRole('status').textContent).toBe('Second');
  });

  test('closes a specific toast by its returned id and closes all remaining toasts without an id', () => {
    const {result} = renderHook(() => useToastContext(), {
      wrapper: ({children}) => <ToastProvider timeout={'persistent'}>{children}</ToastProvider>,
    });
    let secondId: string | undefined;

    act(() => {
      result.current.queueToast('First');
      secondId = result.current.queueToast('Second');
      result.current.queueToast('Third');
    });
    act(() => {result.current.closeToast(secondId)});
    advanceTime(fadeDuration);

    expect(screen.getAllByRole('status').map(toast => toast.textContent)).toEqual(['First', 'Third']);

    act(() => {result.current.closeToast()});
    advanceTime(fadeDuration);

    expect(screen.queryAllByRole('status')).toHaveLength(0);
  });
});

describe('toast', () => {
  test('should expose close through the ref', () => {
    vi.useFakeTimers();
    try {
      const ref = createRef<ToastRef>();
      const closeCallback = vi.fn();
      render(<Toast timeout={'persistent'} id={'toast-test'} message={'testing'} closeCallback={closeCallback} ref={ref}/>);

      expect(ref.current).not.toBeNull();
      act(() => {
        ref.current?.close();
        vi.advanceTimersByTime(fadeDuration);
      });
      expect(closeCallback).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  test('should render toast', () => {
    const {container} = render(<Toast timeout={'persistent'} id={'toast-test'} message={'testing'} closeCallback={() => {}}/>);
    
    const toast = container.getElementsByClassName('toast')[0];
    expect(toast).toBeDefined();
  });

  test('should render toast with close button', () => {
    const {container} = render(<Toast timeout={'persistent'} id={'toast-test'} message={'testing'} closeCallback={() => {}} dismissible/>);

    const button = container.getElementsByClassName('closeButton')[0];
    expect(button).toBeDefined();
  });
});

function ErrorTest() {
  const { queueToast } = useToastContext();
  queueToast('Test toast');
  return null;
}

function TestComponent() {
  const { queueToast } = useToastContext();

  return (
    <button onClick={() => queueToast('Toast message')}>Show Toast</button>
  );
}
