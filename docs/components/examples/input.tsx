'use client';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {Input, InputDecorator} from '@hbuesing/ui-library';
import type {ReactNode} from 'react';
import {PreviewColumn} from './preview-layout';

const variants = [
  { variant: 'outlined', title: 'Outlined' },
  { variant: 'basic', title: 'Basic' },
] as const;

type InputVariant = (typeof variants)[number]['variant'];

export function InputPreviewRow({children}: { children: ReactNode }) {
  return (
    <div className="not-prose my-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] items-start gap-3">
      {children}
    </div>
  );
}

export function InputVariantComparison({children}: { children: (variant: InputVariant) => ReactNode }) {
  return (
    <InputPreviewRow>
      {variants.map(({variant, title}) => (
        <div key={variant} className="min-w-0" role="group" aria-label={title + ' inputs'}>
          <p className="mb-3 text-sm font-medium">{title}</p>
          <PreviewColumn>{children(variant)}</PreviewColumn>
        </div>
      ))}
    </InputPreviewRow>
  );
}

export default function InputVariants() {
  const dark = usePreviewDarkMode();

  return (
    <InputPreviewRow>
      <Input label="Outlined" variant="outlined" dark={dark}/>
      <Input label="Basic" variant="basic" dark={dark}/>
    </InputPreviewRow>
  );
}

export function InputAttributes() {
  const dark = usePreviewDarkMode();

  return (
    <InputVariantComparison>
      {(variant) => (
        <>
          <Input label="Required" variant={variant} dark={dark} required/>
          <Input label="Disabled" variant={variant} dark={dark} disabled/>
          <Input label="Number" variant={variant} dark={dark} type="number"/>
          <Input label="Password" variant={variant} dark={dark} type="password"/>
        </>
      )}
    </InputVariantComparison>
  );
}

export function InputHelp() {
  const dark = usePreviewDarkMode();

  return (
    <InputPreviewRow>
      <Input label="Outlined" variant="outlined" dark={dark} helpText="Input with help text"/>
      <Input label="Basic" variant="basic" dark={dark} helpText="Input with help text"/>
    </InputPreviewRow>
  );
}

export function InputHelpEmpty() {
  const dark = usePreviewDarkMode();

  return (
    <InputPreviewRow>
      <Input label="With helpText" variant="outlined" dark={dark} helpText="Input with help text"/>
      <Input label="Empty helpText" variant="outlined" dark={dark} helpText=" "/>
    </InputPreviewRow>
  );
}

export function InputError() {
  const dark = usePreviewDarkMode();

  return (
    <InputVariantComparison>
      {(variant) => (
        <>
          <Input label="Error" variant={variant} error dark={dark} helpText=" " defaultValue="Lorem ipsum"/>
          <Input label="Error" variant={variant} error dark={dark} helpText="Error message" defaultValue="Lorem ipsum"/>
        </>
      )}
    </InputVariantComparison>
  );
}

export function InputDeco() {
  const dark = usePreviewDarkMode();

  return (
    <InputVariantComparison>
      {(variant) => {
        const label = variant.charAt(0).toUpperCase() + variant.slice(1);

        return (
          <>
            <Input label={label} variant={variant} dark={dark}>
              <InputDecorator>
                <svg width={20} height={20} fill="#222222">
                  <use href="/icons/eye-solid.svg#eye"/>
                </svg>
              </InputDecorator>
            </Input>
            <Input label={label} variant={variant} dark={dark} defaultValue="hello-world">
              <InputDecorator>.com</InputDecorator>
            </Input>
          </>
        );
      }}
    </InputVariantComparison>
  );
}
