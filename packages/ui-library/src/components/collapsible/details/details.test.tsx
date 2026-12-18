import {fireEvent, render, screen} from '@testing-library/react';
import {describe, expect, test} from 'vitest';
import {Details} from './details';

describe('details', () => {
  test('toggles the disclosure when its summary is clicked', () => {
    const {container} = render(<Details summary={'Testing'}>Hello World</Details>);

    const details = container.getElementsByTagName('details')[0];
    const summary = screen.getByText('Testing');
    expect(details.open).toBe(false);

    fireEvent.click(summary);
    expect(details.open).toBe(true);
    expect(details.contains(screen.getByText('Hello World'))).toBe(true);

    fireEvent.click(summary);
    expect(details.open).toBe(false);
  });

  test('should render details in dark mode', () => {
    const {container} = render(<Details summary={'Testing'} dark>Hello World</Details>);

    const details = container.getElementsByTagName('details')[0];
    expect(details.classList.contains('dark')).toBe(true);
  });

  test('should render details with divider', () => {
    render(<Details summary={'Testing'} divider>Hello World</Details>);

    expect(screen.getByText('Testing').classList.contains('divider')).toBe(true);
  });
});