import {render, screen, fireEvent, within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {describe, expect, test, vi} from 'vitest';
import type {SelectProps} from './types';
import React, {useState} from 'react';
import {Select} from './select';

const options: SelectProps['options'] = [
  {value: 'apple', label: 'Apple'},
  {value: 'banana', label: 'Banana'},
  {value: 'orange', label: 'Orange'},
];

describe('Select component', () => {
  test('should render placeholder', () => {
    render(<Select value={''} onChange={() => {
    }} options={options} placeholder='Pick a fruit'/>);

    const button = screen.getByRole('button', {name: /pick a fruit/i});
    expect(button).toBeDefined();
  });

  test('should open the list when clicking the trigger', () => {
    render(<Select value={''} onChange={() => {
    }} options={options} placeholder='Pick a fruit'/>);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    const list = screen.getByRole('listbox');
    expect(list).toBeDefined();
    const firstOption = screen.getByText('Apple');
    expect(firstOption).toBeDefined();
  });

  test('should select an option when clicking it', () => {
    const handleChange = vi.fn();
    render(<Select value={''} onChange={handleChange} options={options} placeholder='Pick a fruit'/>);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    const banana = screen.getByText('Banana');
    fireEvent.click(banana);

    expect(handleChange).toHaveBeenCalledWith('banana');
  });

  test('should update selected value in a controlled wrapper', () => {
    const Controlled = () => {
      const [value, setValue] = useState('');
      return <Select value={value} onChange={setValue} options={options} placeholder='Pick a fruit'/>;
    };

    render(<Controlled/>);
    const button = screen.getByRole('button');

    fireEvent.click(button);
    const orange = screen.getByText('Orange');
    fireEvent.click(orange);

    expect(button.textContent).toBe('Orange');
  });

  test('should open and select first option with keyboard', () => {
    const handleChange = vi.fn();
    render(<Select value='' onChange={handleChange} options={options} placeholder='Pick a fruit'/>);

    const button = screen.getByRole('button');

    fireEvent.keyDown(button, {key: 'ArrowDown'});
    fireEvent.keyDown(button, {key: 'Enter'});

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith('apple');
  });

  test('should move active option with ArrowDown when open', () => {
    const handleChange = vi.fn();
    render(<Select value={''} onChange={handleChange} options={options} placeholder='Pick a fruit'/>);

    const button = screen.getByRole('button');

    fireEvent.click(button);
    fireEvent.keyDown(button, {key: 'ArrowDown'});
    fireEvent.keyDown(button, {key: 'Enter'});

    expect(handleChange).toHaveBeenCalledWith('banana');
  });

  test('should skip disabled options when navigating', () => {
    const handleChange = vi.fn();
    const opts = [
      {value: 'apple', label: 'Apple', disabled: true},
      {value: 'banana', label: 'Banana'},
    ];

    render(<Select value={''} onChange={handleChange} options={opts} placeholder='Pick a fruit'/>);

    const button = screen.getByRole('button');

    fireEvent.keyDown(button, {key: 'ArrowDown'});
    fireEvent.keyDown(button, {key: 'Enter'});

    expect(handleChange).toHaveBeenCalledWith('banana');
  });

  test('should navigate upwards with ArrowUp', () => {
    const handleChange = vi.fn();
    render(<Select value={''} onChange={handleChange} options={options} placeholder='Pick a fruit'/>);

    const button = screen.getByRole('button');

    fireEvent.click(button);
    fireEvent.keyDown(button, {key: 'ArrowDown'});
    fireEvent.keyDown(button, {key: 'ArrowUp'});
    fireEvent.keyDown(button, {key: 'Enter'});

    expect(handleChange).toHaveBeenCalledWith('apple');
  });

  test('should close the list when clicking outside', () => {
    render(
      <div>
        <Select value={''} onChange={() => {
        }} options={options} placeholder='Pick a fruit'/>
        <button>Outside</button>
      </div>
    );

    const selectButton = screen.getByRole('button', {name: /pick a fruit/i});
    fireEvent.click(selectButton);

    const list = screen.getByRole('listbox');
    expect(list).toBeDefined();

    const outside = screen.getByText('Outside');
    fireEvent.pointerDown(outside);

    expect(screen.queryByRole('listbox')).toBeNull();
    expect(selectButton.getAttribute('aria-expanded')).toBe('false');
  });

  test('should close list on Escape', () => {
    render(<Select value={''} onChange={() => {
    }} options={options} placeholder='Pick a fruit'/>);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(button.getAttribute('aria-expanded')).toBe('true');

    fireEvent.keyDown(button, {key: 'Escape'});

    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  test('should accumulate values in multi mode (controlled)', () => {
    const Controlled = () => {
      const [value, setValue] = useState<string[]>([]);
      return (
        <Select
          multi
          value={value}
          onChange={setValue}
          options={options}
          placeholder="Pick fruits"
        />
      );
    };

    render(<Controlled />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    fireEvent.click(screen.getByText('Apple'));
    fireEvent.click(screen.getByText('Banana'));

    expect(button.textContent).toContain('Apple');
    expect(button.textContent).toContain('Banana');
  });

  test('should deselect option in multi mode', () => {
    const Controlled = () => {
      const [value, setValue] = useState<string[]>(['apple']);
      return (
        <Select
          multi
          value={value}
          onChange={setValue}
          options={options}
          placeholder="Pick fruits"
        />
      );
    };

    render(<Controlled />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    const listbox = screen.getByRole('listbox');
    const appleOption = within(listbox).getByText('Apple');

    fireEvent.click(appleOption);

    expect(button.textContent).not.toContain('Apple');
  });

  test('should compute displayLabel correctly for single and multi mode', () => {
    const { rerender } = render(
      <Select value="apple" onChange={() => {}} options={options} placeholder="Pick" />
    );

    expect(screen.getByRole('button').textContent).toEqual('Apple');

    rerender(
      <Select
        multi
        value={['apple', 'banana']}
        onChange={() => {}}
        options={options}
        placeholder="Pick"
      />
    );

    const button = screen.getByRole('button');
    expect(button.textContent).toEqual('Apple, Banana');

    rerender(
      <Select value="" onChange={() => {}} options={options} placeholder="Pick a fruit" />
    );
    expect(screen.getByRole('button').textContent).toEqual('Pick a fruit');
  });

  test('should return focus to button after selecting an option', () => {
    render(<Select value="" onChange={() => {}} options={options} placeholder="Pick" />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    const option = screen.getByRole('option', { name: 'Apple' });
    fireEvent.click(option);

    expect(document.activeElement).toBe(button);
  });

  test('openList sets activeIndex correctly depending on selection', () => {
    const Controlled = () => {
      const [value, setValue] = useState('banana');
      return <Select value={value} onChange={setValue} options={options} placeholder="Pick" />;
    };

    render(<Controlled />);
    const button = screen.getByRole('button');

    fireEvent.click(button);
    expect(button.getAttribute('aria-activedescendant')).toBeDefined();

    fireEvent.click(button);
    fireEvent.click(button);
    expect(button.getAttribute('aria-activedescendant')).toBeDefined();
  });

  test('getNextEnabledIndex skips disabled options and selects first enabled option', () => {
    const Controlled = () => {
      const [value, setValue] = useState('');
      const opts = [
        { value: 'apple', label: 'Apple', disabled: true },
        { value: 'banana', label: 'Banana', disabled: true },
        { value: 'orange', label: 'Orange' },
      ];
      return <Select value={value} onChange={setValue} options={opts} placeholder="Pick" />;
    };

    render(<Controlled />);
    const button = screen.getByRole('button');

    fireEvent.click(button);

    fireEvent.keyDown(button, { key: 'ArrowDown' });
    fireEvent.keyDown(button, { key: 'Enter' });

    expect(button.textContent).toContain('Orange');
  });

  test('should close dropdown when clicking outside', () => {
    render(
      <div>
        <Select value="" onChange={() => {}} options={options} placeholder="Pick" />
        <button>Outside</button>
      </div>
    );

    const selectButton = screen.getByRole('button', { name: /Pick/i });
    fireEvent.click(selectButton);

    expect(screen.getByRole('listbox')).toBeDefined();

    const outsideButton = screen.getByText('Outside');
    fireEvent.pointerDown(outsideButton);

    expect(screen.queryByRole('listbox')).toBeNull();
    expect(selectButton.getAttribute('aria-expanded')).toBe('false');
  });
});

describe('Searchable Select', () => {
  test('filters grouped labels and skips disabled options when selecting from the search field', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Select
        searchable
        searchPlaceholder='Find a fruit'
        value=''
        onChange={onChange}
        placeholder='Pick a fruit'
        options={[
          {label: 'Unavailable', disabled: true, options: [{value: 'cranberry', label: 'Cranberry'}]},
          {label: 'Berries', options: [
            {value: 'raspberry', label: 'Black Raspberry', disabled: true},
            {value: 'blackberry', label: 'Black Berry'},
            {value: 'blueberry', label: 'Blue Berry'},
          ]},
          {label: 'Citrus', options: [{value: 'orange', label: 'Orange'}]},
        ]}
      />
    );

    const button = screen.getByRole('button');
    await user.tab();
    await user.keyboard('{Enter}');
    const search = screen.getByRole<HTMLInputElement>('combobox', {name: 'Find a fruit'});
    expect(document.activeElement).toBe(search);

    await user.tab({shift: true});
    expect(document.activeElement).toBe(button);
    const [label] = search.labels ?? [];
    expect(label).toBeInstanceOf(HTMLLabelElement);
    await user.click(label);
    expect(document.activeElement).toBe(search);

    await user.type(search, ' BERRY ');
    expect(screen.queryByRole('group', {name: 'Citrus'})).toBeNull();
    expect(screen.getByRole('option', {name: 'Cranberry'}).getAttribute('aria-disabled')).toBe('true');
    expect(screen.getByRole('option', {name: 'Black Raspberry'}).getAttribute('aria-disabled')).toBe('true');
    expect(search.getAttribute('aria-activedescendant')).toBe(screen.getByRole('option', {name: 'Black Berry'}).id);

    await user.keyboard('{ArrowDown}{Enter}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith('blueberry');
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(document.activeElement).toBe(button);
  });

  test('keeps multi selections across queries and resets search after closing', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [value, setValue] = useState(['apple']);
      return <Select multi searchable value={value} onChange={setValue} options={options} placeholder='Pick fruit'/>;
    }

    render(<Controlled />);
    const button = screen.getByRole('button');
    await user.click(button);
    const search = screen.getByRole('combobox');

    await user.type(search, 'banana');
    await user.click(screen.getByRole('option', {name: 'Banana'}));
    expect(button.textContent).toBe('Apple, Banana');
    expect(document.activeElement).toBe(search);
    expect(search).toHaveProperty('value', 'banana');

    await user.clear(search);
    await user.type(search, 'pear');
    expect(within(screen.getByRole('listbox')).queryAllByRole('option')).toHaveLength(0);
    expect(search.hasAttribute('aria-activedescendant')).toBe(false);
    await user.keyboard('{Enter}');
    expect(button.textContent).toBe('Apple, Banana');

    await user.keyboard('{Escape}');
    expect(document.activeElement).toBe(button);
    expect(screen.queryByRole('combobox')).toBeNull();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('combobox')).toHaveProperty('value', '');
    expect(screen.getAllByRole('option', {selected: true})).toHaveLength(2);

    await user.click(button);
    expect(screen.queryByRole('combobox')).toBeNull();
    expect(document.activeElement).toBe(button);
  });

  test('closes on Tab and cannot open when disabled', async () => {
    const user = userEvent.setup();
    const {rerender} = render(
      <>
        <Select searchable value='' onChange={vi.fn()} options={options} placeholder='Pick fruit'/>
        <button>Next</button>
      </>
    );

    await user.click(screen.getByRole('button', {name: 'Pick fruit'}));
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', {name: 'Next'}));
    expect(screen.queryByRole('combobox')).toBeNull();

    rerender(<Select searchable disabled value='' onChange={vi.fn()} options={options} placeholder='Pick fruit'/>);
    await user.click(screen.getByRole('button', {name: 'Pick fruit'}));
    expect(screen.queryByRole('combobox')).toBeNull();
  });
});
