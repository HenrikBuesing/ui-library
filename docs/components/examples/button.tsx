'use client';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {PreviewRow} from './preview-layout';
import {Button} from '@hbuesing/ui-library';
import type {ComponentProps} from 'react';

const variants = [
  {value: 'filled', label: 'Filled'},
  {value: 'outlined', label: 'Outlined'},
  {value: 'text', label: 'Text'},
] as const;

const sizes = [
  {value: 'small', label: 'Small'},
  {value: 'medium', label: 'Medium'},
  {value: 'large', label: 'Large'},
] as const;

const colors = [
  {value: 'info', label: 'Info'},
  {value: 'success', label: 'Success'},
  {value: 'warning', label: 'Warning'},
  {value: 'error', label: 'Error'},
  {value: '#37edde', label: 'Custom teal'},
  {value: '#9437ed', label: 'Custom purple'},
] as const;

export function ButtonVariants({rounded = false}: { rounded?: boolean }) {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      {variants.map(({value, label}) => (
        <Button key={value} variant={value} rounded={rounded} dark={dark}>
          {label}
        </Button>
      ))}
    </PreviewRow>
  );
}

export function ButtonStates({variant}: { variant: ComponentProps<typeof Button>['variant'] }) {
  const dark = usePreviewDarkMode();
  const label = variants.find(({value}) => value === variant)?.label;

  return (
    <PreviewRow>
      <Button variant={variant} dark={dark}>{label}</Button>
      <Button variant={variant} dark={dark} disabled>Disabled</Button>
      <Button variant={variant} dark={dark} href={`#${variant}`}>Link</Button>
    </PreviewRow>
  );
}

export function ButtonSizes() {
  const dark = usePreviewDarkMode();

  return variants.map(({value: variant, label}) => (
    <div key={variant} className="my-4" role="group" aria-label={`${label} sizes`}>
      <span className="text-sm font-medium">{label}</span>
      <PreviewRow>
        {sizes.map(({value, label}) => (
          <Button key={value} variant={variant} size={value} dark={dark}>
            {label}
          </Button>
        ))}
      </PreviewRow>
    </div>
  ));
}

export function ButtonColors() {
  const dark = usePreviewDarkMode();

  return variants.map(({value: variant, label}) => (
    <div key={variant} className="my-4" role="group" aria-label={`${label} colors`}>
      <span className="text-sm font-medium">{label}</span>
      <PreviewRow>
        {colors.map(({value, label}) => (
          <Button key={value} variant={variant} color={value} dark={dark}>
            {label}
          </Button>
        ))}
      </PreviewRow>
    </div>
  ));
}
