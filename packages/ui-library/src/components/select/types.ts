import type {BaseProps} from '../common/types';
import type {CSSProperties} from 'react';

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type SelectOptionGroup = {
  label: string;
  options: SelectOption[];
  disabled?: boolean;
}

export type OptionProps = {
  active: boolean;
  disabled: boolean;
  index: number;
  listId: string;
  onSelect: (val: string) => void;
  option: SelectOption;
  setActiveIndex: (index: number) => void;
  value: string | string[];
}

export type SelectProps = BaseProps & {
  options: SelectOption[] | SelectOptionGroup [];
  placeholder: string;
  disabled?: boolean;
  openPosition?: 'top' | 'bottom';
  searchable?: boolean;
  searchPlaceholder?: string;
  width?: CSSProperties['width'];
} & ({
  onChange: (value: string) => void;
  value: string;
  multi?: false;
} | {
  multi: true;
  onChange: (value: string[]) => void;
  value: string[]
});

export type RenderOption = {
  option: SelectOption;
  disabled: boolean;
  index: number;
};

export type RenderItem = RenderOption | {
  label: string;
  options: RenderOption[];
};
