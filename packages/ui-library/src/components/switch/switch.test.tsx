import {fireEvent, render} from '@testing-library/react';
import {describe, expect, test, vi} from 'vitest';
import {createRef} from 'react';
import {Switch} from './switch';

describe('general', () => {
  test('should render switch', () => {
    const {container} = render(<Switch/>);
    const switcher = container.getElementsByClassName('switch')[0];

    expect(switcher).toBeDefined();
  });

  test('should render dark mode switch', () => {
    const {container} = render(<Switch dark/>);
    const switcher = container.getElementsByClassName('switch dark')[0];

    expect(switcher).toBeDefined();
  });

  test('should render small switch', () => {
    const {container} = render(<Switch size={'small'}/>);
    const switcher = container.getElementsByClassName('switch small')[0];

    expect(switcher).toBeDefined();
  });

  test('should render switch with custom color', () => {
    const {container} = render(<Switch color={'red'}/>);
    const switcher = container.getElementsByClassName('switch')[0] as HTMLDivElement;

    expect(switcher.getAttribute('style')).toEqual('--uil-switch-color: red;');
  });
  
  test('should toggle the switch and expose the input through an object ref', () => {
    const ref = createRef<HTMLInputElement>();
    const onChange = vi.fn();
    const {container, unmount} = render(<Switch ref={ref} onChange={onChange}/>);
    const input = container.getElementsByTagName('input')[0];
    const thumb = container.getElementsByClassName('thumbWrapper')[0];

    expect(ref.current).toBe(input);

    fireEvent.click(thumb);
    expect(input.checked).toBe(true);
    expect(onChange).toHaveBeenCalledTimes(1);

    unmount();
    expect(ref.current).toBeNull();
  });

  test('should run the caller ref cleanup on unmount', () => {
    const cleanup = vi.fn();
    const ref = vi.fn<(input: HTMLInputElement | null) => () => void>(() => cleanup);
    const {container, unmount} = render(<Switch ref={ref}/>);

    expect(ref).toHaveBeenCalledWith(container.getElementsByTagName('input')[0]);

    unmount();
    expect(cleanup).toHaveBeenCalledTimes(1);
    expect(ref).toHaveBeenCalledTimes(1);
  });

  test('should check switch', () => {
    const fn = vi.fn();
    const {container} = render(<Switch onChange={fn}/>);
    const input = container.getElementsByTagName('input')[0];
    const thumb = container.getElementsByClassName('thumbWrapper')[0];
    
    fireEvent.click(thumb);

    expect(input.checked).toBeTruthy();
    expect(fn).toHaveBeenCalled();
  });
});