import type {BaseComponentProps, Size, Status} from '../common/types';
import type {HTMLAttributeAnchorTarget, ReactNode, Ref} from 'react';

export type ButtonProps = Omit<BaseComponentProps<'button'>, 'ref'> & {
  children: ReactNode;
  variant: 'filled' | 'outlined' | 'text';
  color?: `#${string}` | Status;
  rounded?: boolean;
  size?: Size;
} & ({
  href: string;
  target?: HTMLAttributeAnchorTarget;
  ref?: Ref<HTMLAnchorElement> | undefined;
} | {
  href?: never;
  target?: never;
  ref?: Ref<HTMLButtonElement> | undefined;
});
