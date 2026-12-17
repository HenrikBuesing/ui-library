import React, {type KeyboardEvent, useEffect, useId, useMemo, useRef, useState} from 'react';
import type {RenderItem, RenderOption, SelectProps} from './types';
import global from '../common/styles/global.module.scss';
import addAttribution from '@utils/addAttribution';
import styles from './select.module.scss';
import cls from '@utils/conditionalClass';
import {Option} from './option';
import {Input} from '../input';

export function Select(props: SelectProps) {
  const {
    dark,
    disabled,
    multi,
    onChange,
    openPosition = 'bottom',
    options,
    placeholder,
    searchable,
    searchPlaceholder = 'Search options',
    value,
    width
  } = props;

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [query, setQuery] = useState('');

  const listId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const searchFieldRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const renderItems = useMemo(() => {
    let index = 0;

    return options.map((item): RenderItem => {
      if ('options' in item) {
        return {
          label: item.label,
          options: item.options.map(option => ({
            option,
            disabled: item.disabled === true || option.disabled === true,
            index: index++
          }))
        };
      }

      return {option: item, disabled: Boolean(item.disabled), index: index++};
    });
  }, [options]);

  const flatOptions = renderItems.flatMap(item => 'options' in item ? item.options : [item]);
  const selectedOptions = flatOptions.filter(item => multi ? value.includes(item.option.value) : item.option.value === value);

  const displayLabel = selectedOptions.length === 0 ? placeholder : selectedOptions.map(o => o.option.label).join(', ');

  const visibleItems = useMemo(() => {
    const search = searchable ? query.trim().toLowerCase() : '';
    if (!search) return renderItems;

    const matches = (item: RenderOption) => item.option.label.toLowerCase().includes(search);

    return renderItems.reduce<RenderItem[]>((items, item) => {
      if ('options' in item) {
        const matchingOptions = item.options.filter(matches);
        if (matchingOptions.length) items.push({...item, options: matchingOptions});
      } else if (matches(item)) {
        items.push(item);
      }

      return items;
    }, []);
  }, [query, renderItems, searchable]);

  const visibleOptions = visibleItems.flatMap(item => 'options' in item ? item.options : [item]);
  const enabledOptions = visibleOptions.filter(item => !item.disabled);
  const activeOption = enabledOptions.find(item => item.index === activeIndex) ?? enabledOptions[0];
  const activeOptionId = open && activeOption ? `${listId}-option-${activeOption.index}` : undefined;

  function handleSelect(val: string) {
    if (!open || disabled) return;

    if (multi) {
      let newValue: string[];

      if (value.includes(val)) {
        newValue = value.filter(v => v !== val);
      } else {
        newValue = [...value, val];
      }

      onChange(newValue);
    } else {
      onChange(val);
      setOpen(false);
      buttonRef.current?.focus();
    }
  }

  function openList() {
    if (disabled) return;

    const selectedItem = selectedOptions.find(item => !multi && !item.disabled);
    setActiveIndex(selectedItem?.index ?? -1);
    setQuery('');
    setOpen(true);
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement | HTMLInputElement>) {
    if (disabled || e.nativeEvent.isComposing) return;

    const isSearchInput = e.currentTarget.tagName === 'INPUT';

    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        e.preventDefault();

        if (!open) {
          openList();
          break;
        }

        const position = enabledOptions.indexOf(activeOption);
        const next = enabledOptions[position + (e.key === 'ArrowDown' ? 1 : -1)];
        if (next) setActiveIndex(next.index);
        break;
      }
      case 'Home':
      case 'End': {
        if (!open || isSearchInput) break;
        e.preventDefault();

        const item = e.key === 'Home' ? enabledOptions[0] : enabledOptions.at(-1);
        if (item) setActiveIndex(item.index);
        break;
      }
      case 'Enter':
      case ' ': {
        if (e.key === ' ' && isSearchInput) break;
        e.preventDefault();

        if (!open) {
          openList();
        } else if (activeOption) {
          handleSelect(activeOption.option.value);
        }
        break;
      }
      case 'Escape':
        if (open) {
          e.preventDefault();
          e.stopPropagation();
          setOpen(false);
          if (isSearchInput) buttonRef.current?.focus();
        }
        break;
    }
  }

  function renderOption(item: RenderOption) {
    return (
      <Option
        key={item.option.value}
        option={item.option}
        disabled={item.disabled}
        active={activeOption?.index === item.index}
        value={value}
        index={item.index}
        onSelect={handleSelect}
        setActiveIndex={setActiveIndex}
        listId={listId}
      />
    );
  }

  useEffect(() => {
    if (!open) return;
    if (disabled) return setOpen(false);

    if (searchable) searchFieldRef.current?.querySelector('input')?.focus();

    const ownerDocument = wrapperRef.current?.ownerDocument;

    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) setOpen(false);
    }

    ownerDocument?.addEventListener('pointerdown', handleClickOutside);
    return () => ownerDocument?.removeEventListener('pointerdown', handleClickOutside);
  }, [disabled, open, searchable]);

  useEffect(() => {
    const list = listRef.current;
    const option = activeOptionId && list?.ownerDocument.querySelector(`#${activeOptionId}`);
    if (!list || !option) return;

    const listBounds = list.getBoundingClientRect();
    const optionBounds = option.getBoundingClientRect();
    if (optionBounds.top < listBounds.top) {
      list.scrollTop += optionBounds.top - listBounds.top;
    } else if (optionBounds.bottom > listBounds.bottom) {
      list.scrollTop += optionBounds.bottom - listBounds.bottom;
    }
  }, [activeOptionId, visibleItems]);

  return (
    <div
      className={cls([styles.selectWrapper, dark && global.dark])}
      ref={wrapperRef}
      style={{width: width, minWidth: width}}
      onBlur={searchable && open ? event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      } : undefined}
    >
      <button
        ref={buttonRef}
        type={'button'}
        aria-haspopup={'listbox'}
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={searchable ? undefined : activeOptionId}
        disabled={disabled}
        onMouseDown={open && searchable ? event => event.preventDefault() : undefined}
        onClick={() => {
          if (open) {
            setOpen(false);
            if (searchable) buttonRef.current?.focus();
          } else {
            openList();
          }
        }}
        onKeyDown={onKeyDown}
        className={cls([styles.trigger, disabled && styles.disabled])}
        aria-label={displayLabel}
        title={displayLabel}
      >
        <span className={styles.displayText}>{displayLabel}</span>

        <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' className={styles.chevron} ref={el => addAttribution(el)} aria-hidden>
          <path d='M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z'/>
        </svg>
      </button>

      <div
        aria-hidden={!open}
        className={cls([styles.optionsList, open && styles.open, openPosition === 'top' ? styles.top : styles.bottom])}
        onMouseDown={searchable ? event => {
          const searchInput = searchFieldRef.current?.querySelector('input');
          if (event.target !== searchInput && event.target !== listRef.current) event.preventDefault();
        } : undefined}
      >
        {searchable &&
          <div className={styles.searchField} ref={searchFieldRef}>
            <Input
              label={searchPlaceholder}
              variant='outlined'
              type='text'
              role='combobox'
              autoComplete='off'
              aria-autocomplete='list'
              aria-expanded={open}
              aria-controls={listId}
              aria-activedescendant={activeOptionId}
              disabled={!open || disabled}
              value={query}
              onChange={event => {
                setQuery(event.target.value);
                setActiveIndex(-1);
              }}
              onKeyDown={onKeyDown}
            />
          </div>
        }

        <div id={listId} role='listbox' ref={listRef} aria-label={placeholder} aria-multiselectable={multi} className={styles.scrollArea}>
          {visibleItems.map(item => 'options' in item ?
            <div key={`group-${item.label}`} role='group' aria-label={item.label}>
              <div className={styles.group} aria-hidden>{item.label}</div>
              
              {item.options.map(renderOption)}
            </div>
           : renderOption(item))}
        </div>
      </div>
    </div>
  );
}
