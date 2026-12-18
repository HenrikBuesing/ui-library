import {render, screen, within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {describe, expect, test, vi} from 'vitest';
import {type SubmitEvent, useState} from 'react';
import {DateInput} from './dateInput';

const placeholder = 'Appointment date';

function ControlledDateInput({initialValue = null, locale, onChange}: {
  initialValue?: Date | null;
  locale: string;
  onChange: (date: Date | null) => void;
}) {
  const [value, setValue] = useState(initialValue);

  return <DateInput placeholder={placeholder} value={value} locale={locale} onChange={date => {
    onChange(date);
    setValue(date);
  }}/>;
}

describe('DateInput', () => {
  test('commits a day-first leap date with Enter without submitting the form', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onSubmit = vi.fn((event: SubmitEvent<HTMLFormElement>) => event.preventDefault());

    render(
      <form onSubmit={onSubmit}>
        <ControlledDateInput locale={'de-DE'} onChange={onChange}/>
        <button type={'submit'}>Save</button>
      </form>
    );
    const input = screen.getByRole<HTMLInputElement>('textbox', {name: placeholder});

    input.focus();
    await user.keyboard('29.2.2028');
    expect(onChange).not.toHaveBeenCalled();

    await user.keyboard('{Enter}');

    expect(onChange).toHaveBeenCalledWith(new Date(2028, 1, 29));
    expect(input.value).toBe('29.02.2028');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test('commits a month-first date when the input loses focus', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<ControlledDateInput locale={'en-US'} onChange={onChange}/>);
    const input = screen.getByRole<HTMLInputElement>('textbox', {name: placeholder});

    input.focus();
    await user.keyboard('4/9/2028');
    expect(onChange).not.toHaveBeenCalled();

    await user.tab();

    expect(onChange).toHaveBeenCalledExactlyOnceWith(new Date(2028, 3, 9));
    expect(input.value).toBe('04/09/2028');
  });

  test.each(['not a date', '31.04.2028', '09.02.2028', '21.11.2028'])(
    'restores the selected date after rejecting %s',
    async invalidDate => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <DateInput
          placeholder={placeholder}
          value={new Date(2028, 2, 15)}
          min={new Date(2028, 1, 10)}
          max={new Date(2028, 10, 20)}
          locale={'de-DE'}
          onChange={onChange}
        />
      );
      const input = screen.getByRole<HTMLInputElement>('textbox', {name: placeholder});

      await user.clear(input);
      await user.keyboard(invalidDate);
      expect(input.value).toBe(invalidDate);

      await user.keyboard('{Enter}');

      expect(input.value).toBe('15.03.2028');
      expect(onChange).not.toHaveBeenCalled();
    }
  );

  test('reports a cleared date and displays a new value from the parent', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const {rerender} = render(
      <DateInput placeholder={placeholder} value={new Date(2028, 2, 15)} locale={'de-DE'} onChange={onChange}/>
    );
    const input = screen.getByRole<HTMLInputElement>('textbox', {name: placeholder});
    expect(input.value).toBe('15.03.2028');

    await user.clear(input);
    await user.tab();

    expect(onChange).toHaveBeenCalledExactlyOnceWith(null);
    rerender(<DateInput placeholder={placeholder} value={null} locale={'de-DE'} onChange={onChange}/>);
    expect(input.value).toBe('');

    rerender(<DateInput placeholder={placeholder} value={new Date(2028, 6, 4)} locale={'de-DE'} onChange={onChange}/>);
    expect(input.value).toBe('04.07.2028');
  });

  test('updates the displayed date when a day is selected in the calendar', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<ControlledDateInput initialValue={new Date(2028, 3, 15)} locale={'en-US'} onChange={onChange}/>);
    const input = screen.getByRole<HTMLInputElement>('textbox', {name: placeholder});

    await user.click(screen.getByRole('button'));
    const calendar = screen.getByRole('dialog', {name: 'Date picker'});
    await user.click(within(calendar).getByRole('button', {name: '18'}));

    expect(onChange).toHaveBeenLastCalledWith(new Date(2028, 3, 18));
    expect(input.value).toBe('04/18/2028');
    expect(screen.queryByRole('dialog', {name: 'Date picker'})).toBeNull();
  });

  test.each(['disabled', 'readOnly'] as const)('prevents editing and opening the calendar when %s', async mode => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<DateInput placeholder={placeholder} value={new Date(2028, 3, 15)} locale={'en-US'} onChange={onChange} {...{[mode]: true}}/>);
    const input = screen.getByRole<HTMLInputElement>('textbox', {name: placeholder});

    expect(input[mode]).toBe(true);
    await user.click(screen.getByRole('button'));
    await user.click(input);
    await user.keyboard('4/20/2028');

    expect(input.value).toBe('04/15/2028');
    expect(screen.queryByRole('dialog', {name: 'Date picker'})).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });
});
