import {render, screen} from '@testing-library/react';
import {InputDecorator} from './inputDecorator';
import {describe, expect, test} from 'vitest';
import {Textarea} from './textarea';
import {createRef} from 'react';
import {Input} from './input';

describe('input', () => {
  test('should attach the ref to the native input', () => {
    const ref = createRef<HTMLInputElement>();
    const {unmount} = render(<Input label={'basic'} variant={'basic'} ref={ref}/>);

    expect(ref.current).toBe(screen.getByRole('textbox'));

    unmount();
    expect(ref.current).toBeNull();
  });

  test('should restore the generated input id when an explicit id is removed', () => {
    const {rerender} = render(<Input label={'Name'} variant={'basic'}/>);
    const generatedId = screen.getByRole('textbox', {name: 'Name'}).id;

    rerender(<Input label={'Name'} variant={'basic'} id={'custom-name'}/>);
    expect(screen.getByRole('textbox', {name: 'Name'}).id).toBe('custom-name');

    rerender(<Input label={'Name'} variant={'basic'}/>);
    expect(screen.getByRole('textbox', {name: 'Name'}).id).toBe(generatedId);
  });

  test('should render outlined input', () => {
    const {container} = render(<Input label={'outlined'} variant={'outlined'}/>);

    const wrapper = container.getElementsByClassName('outlined');
    expect(wrapper).toBeDefined();

    const label = container.getElementsByClassName('label');
    expect(label.length).toEqual(1);

    expect(label[0].textContent).toEqual('outlined');
  });

  test('should render basic input', () => {
    const {container} = render(<Input label={'basic'} variant={'basic'}/>);

    const wrapper = container.getElementsByClassName('basic');
    expect(wrapper).toBeDefined();

    const label = container.getElementsByClassName('label');
    expect(label.length).toEqual(1);

    expect(label[0].textContent).toEqual('basic');
  });

  test('should render input with helpText', () => {
    const {container} = render(<Input label={'basic'} variant={'basic'} helpText={'helpText'}/>);

    const help = container.getElementsByClassName('helpText')[0];
    expect(help.textContent).toEqual('helpText');

    const input = container.getElementsByClassName('input')[0] as HTMLInputElement;

    expect(input.getAttribute('aria-describedby')).toEqual(help.id);
  });

  test('should render input with children', () => {
    const {container} = render(
      <Input label={'basic'} variant={'basic'}>
        <InputDecorator>testing</InputDecorator>
      </Input>
    );

    const decorator = container.getElementsByClassName('decorator');
    expect(decorator).toBeDefined();
  });

  test('should render dark input', () => {
    const {container} = render(<Input label={'outlined'} variant={'outlined'} dark/>);

    const wrapper = container.getElementsByClassName('dark')[0];
    expect(wrapper.className).toMatch(/\bdark\b/);
  });

  test('should render required input', () => {
    const {container} = render(<Input label={'basic'} variant={'basic'} required/>);

    const asterisk = container.getElementsByClassName('asterisk');
    expect(asterisk).toBeDefined();
  });

  test('should render disabled input', () => {
    const {container} = render(<Input label={'basic'} variant={'basic'} disabled/>);

    const input = container.getElementsByClassName('input')[0] as HTMLInputElement;
    expect(input.disabled).toBeTruthy();
  });

  test('should render error input', () => {
    const {container} = render(<Input label={'basic'} variant={'basic'} helpText={'error'} error/>);

    const wrapper = container.getElementsByClassName('inputWrapper error');
    expect(wrapper[0]).toBeDefined();

    const help = container.getElementsByClassName('helpText error');
    expect(help[0]).toBeDefined();
  });

  test('should throw error invalid children', () => {
    expect(() => {
      render(<Input label={'basic'} variant={'basic'}><div>testing</div></Input>);
    }).toThrowError('<Input> received an invalid child. Expected <InputDecorator />, but got: div.');

    expect(() => {
      // @ts-expect-error -> test using unsupported child
      render(<Input label={'basic'} variant={'basic'}>foo</Input>);
    }).toThrowError('<Input> received an invalid child. Expected <InputDecorator />, but got: string.');
  });
});

describe('InputDecorator', () => {
  test('should render decorator with string', () => {
    const {container} = render(<InputDecorator>testing</InputDecorator>);

    const decorator = container.getElementsByClassName('decorator end visible');
    expect(decorator[0]).toBeDefined();

    expect(decorator[0].children.length).toEqual(0);
    expect(decorator[0].textContent).toEqual('testing');
  });

  test('should render start-aligned decorator', () => {
    const {container} = render(<InputDecorator position={'start'}>testing</InputDecorator>);

    const decorator = container.getElementsByClassName('decorator start');
    expect(decorator[0]).toBeDefined();
  });

  test('should render decorator onFocus', () => {
    const {container} = render(<InputDecorator onFocus>testing</InputDecorator>);

    const decorator = container.getElementsByClassName('decorator end onFocus');
    expect(decorator[0]).toBeDefined();
  });

  test('should render decorator with icon', () => {
    render(
      <InputDecorator>
        <img alt={'test'} src={'test.png'}/>
      </InputDecorator>
    );

    const image = screen.getByAltText('test');
    expect(image).toBeDefined();
  });
});

describe('textarea', () => {
  test('should keep the textarea labeled when its id and help text change', () => {
    const {rerender} = render(<Textarea label={'Notes'} id={'custom-notes'}/>);

    rerender(<Textarea label={'Notes'} helpText={'Optional notes'}/>);
    const textarea = screen.getByRole('textbox', {name: 'Notes'});
    const help = screen.getByText('Optional notes');
    expect(textarea.id).toBeTruthy();
    expect(textarea.getAttribute('aria-describedby')).toBe(help.id);

    rerender(<Textarea label={'Notes'}/>);
    expect(screen.getByRole('textbox', {name: 'Notes'})).toBe(textarea);
    expect(textarea.hasAttribute('aria-describedby')).toBe(false);
  });

  test('should render textarea', () => {
    const {container} = render(<Textarea label={'Test'}/>);
    
    const textarea = container.getElementsByClassName('textarea')[0];
    
    expect(textarea).toBeDefined();
  });

  test('should render not resizable textarea', () => {
    const {container} = render(<Textarea label={'Not resizable'} resize={'none'}/>);

    const textarea = container.getElementsByClassName('textarea')[0] as HTMLTextAreaElement;
    expect(textarea.style.getPropertyValue('--uil-textarea-resize')).toEqual('none');

    const label = container.getElementsByClassName('textareaLabel')[0];
    expect(label.textContent).toEqual('Not resizable');
  });

  test('should render textarea with helpText', () => {
    const {container} = render(<Textarea label={'basic'} helpText={'HelpText'}/>);

    const help = container.getElementsByClassName('helpText')[0];
    expect(help.textContent).toEqual('HelpText');

    const input = container.getElementsByClassName('input')[0] as HTMLInputElement;

    expect(input.getAttribute('aria-describedby')).toEqual(help.id);
  });
});