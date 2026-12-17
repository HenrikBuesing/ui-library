import cls from '@utils/conditionalClass';
import styles from './select.module.scss';
import type {OptionProps} from './types';
import React from 'react';

export function Option(props: OptionProps) {
  const {
    active,
    disabled,
    index,
    listId,
    onSelect,
    option,
    setActiveIndex,
    value,
  } = props;

  const isSelected = Array.isArray(value) ? value.includes(option.value) : value === option.value;

  return (
    <div
      id={`${listId}-option-${index}`}
      role='option'
      aria-selected={isSelected}
      aria-disabled={disabled}
      className={cls([styles.option, active && styles.active, isSelected && styles.selected, disabled && styles.disabled])}
      onMouseEnter={() => {if (!disabled) setActiveIndex(index);}}
      onClick={() => {if (!disabled) onSelect(option.value);}}
    >
      {option.label}
    </div>
  );
}
