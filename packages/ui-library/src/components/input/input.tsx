import {cloneElement, isValidElement, type ReactElement, useId} from 'react';
import type {InputProps, InternalDecoratorProps} from './types';
import global from '../common/styles/global.module.scss';
import {InputDecorator} from './inputDecorator';
import Wrapper from './internal/wrapper';
import styles from './input.module.scss';

export function Input(props: Omit<InputProps, 'placeholder'>) {
  const {
    children,
    dark,
    error,
    helpText,
    id,
    label,
    ref,
    required,
    variant,
    ...inputProps
  } = props;

  const generatedId = useId();
  const ID = id ?? generatedId;
  const helpId = useId();

  if (children && (!isValidElement(children) || children.type !== InputDecorator)) {
    throw new Error(`<Input> received an invalid child. Expected <InputDecorator />, but got: ${isValidElement(children) ? String(children.type) : typeof children}.`);
  }

  const decoratedChild = children ? cloneElement(children as ReactElement<InternalDecoratorProps>, { disabled: inputProps.disabled }) : null;

  return (
    <Wrapper dark={dark} error={error} helpId={helpId} helpText={helpText} id={ID} label={label} required={required} variant={variant}>
      <input
        ref={ref}
        id={ID}
        className={`${styles.input} ${global.fontMedium}`}
        placeholder={''}
        required={required}
        {...inputProps}
        aria-describedby={helpId}
      />

      {decoratedChild}
    </Wrapper>
  );
}
