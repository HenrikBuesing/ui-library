'use client';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {Input, InputDecorator} from '@hbuesing/ui-library';
import {InputPreviewRow, InputVariantComparison} from './input';
import Image from 'next/image';

export default function Deco() {
  return (
    <InputPreviewRow>
      <InputDecorator>
        Decorator without the input component
      </InputDecorator>
    </InputPreviewRow>
  );
}

export function DecoContent() {
  const dark = usePreviewDarkMode();

  return (
    <InputVariantComparison>
      {(variant: 'outlined' | 'basic') => (
        <>
          <Input label={'String'} variant={variant} dark={dark}>
            <InputDecorator>
              Text
            </InputDecorator>
          </Input>

          <Input label={'Image Element'} variant={variant} dark={dark}>
            <InputDecorator>
              <Image src="/icons/eye-solid.png" alt="Input icon" width={20} height={18}/>
            </InputDecorator>
          </Input>

          <Input label={'SVG Element'} variant={variant} dark={dark}>
            <InputDecorator>
              <svg width={20} height={20}>
                <use href={'/icons/eye-solid.svg#eye'}/>
              </svg>
            </InputDecorator>
          </Input>
        </>
      )}
    </InputVariantComparison>
  );
}

export function DecoPosition() {
  const dark = usePreviewDarkMode();

  return (
    <InputVariantComparison>
      {(variant: 'outlined' | 'basic') => (
        <>
          <Input label={'Decorator position'} variant={variant} dark={dark}>
            <InputDecorator position={'start'}>
              start
            </InputDecorator>
          </Input>

          <Input label={'Decorator position'} variant={variant} dark={dark}>
            <InputDecorator position={'end'}>
              end
            </InputDecorator>
          </Input>
        </>
      )}
    </InputVariantComparison>
  );
}

export function DecoHidden() {
  const dark = usePreviewDarkMode();

  return (
    <InputPreviewRow>
      <Input label={'Outlined'} variant={'outlined'} dark={dark}>
        <InputDecorator onFocus>
          <svg width={20} height={20}>
            <use href={'/icons/eye-solid.svg#eye'}/>
          </svg>
        </InputDecorator>
      </Input>

      <Input label={'Basic'} variant={'basic'} dark={dark}>
        <InputDecorator onFocus>
          <svg width={20} height={20}>
            <use href={'/icons/eye-solid.svg#eye'}/>
          </svg>
        </InputDecorator>
      </Input>
    </InputPreviewRow>
  );
}
