'use client';
import {RadioGroup, RadioOption} from '@hbuesing/ui-library';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {PreviewRow} from './preview-layout';
import React, {ChangeEvent} from 'react';

const options: RadioOption[] = [
  {label: 'Foo', value: 'foo'},
  {label: 'Bar', value: 'bar'},
  {label: 'Baz', value: 'baz'}
];

export default function DefaultGroup() {
  const dark = usePreviewDarkMode();
  const [selectedValue, setSelectedValue] = React.useState('foo');

  return (
    <PreviewRow>
      <RadioGroup options={options} selected={selectedValue} onChange={(e: ChangeEvent<HTMLInputElement>) => {setSelectedValue(e.target.value)}} dark={dark}/>
    </PreviewRow>
  );
}

export function GroupDirection() {
  const dark = usePreviewDarkMode();
  const [rowValue, setRowValue] = React.useState('foo');
  const [colValue, setColValue] = React.useState('foo');

  return (
    <>
      <PreviewRow>
        <RadioGroup name={'row'} direction={'row'} options={options} selected={rowValue} onChange={(e: ChangeEvent<HTMLInputElement>) => {setRowValue(e.target.value)}} dark={dark}/>
      </PreviewRow>

      <PreviewRow>
        <RadioGroup name={'column'} direction={'column'} options={options} selected={colValue} onChange={(e: ChangeEvent<HTMLInputElement>) => {setColValue(e.target.value)}} dark={dark}/>
      </PreviewRow>
    </>
  );
}

export function GroupInactive() {
  const dark = usePreviewDarkMode();

  const disabled: RadioOption[] = [
    {label: 'Foo', value: 'foo'},
    {label: 'Bar', value: 'bar'},
    {label: 'Baz', value: 'baz', disabled: true},
  ];

  const [selectedValue, setSelectedValue] = React.useState('foo');

  return (
    <PreviewRow>
      <RadioGroup options={disabled} selected={selectedValue} onChange={(e: ChangeEvent<HTMLInputElement>) => {setSelectedValue(e.target.value)}} dark={dark}/>
      <RadioGroup options={disabled} disabled dark={dark}/>
    </PreviewRow>
  );
}

export function GroupColor() {
  const dark = usePreviewDarkMode();
  const [selectedValue, setSelectedValue] = React.useState('foo');

  return (
    <PreviewRow>
      <RadioGroup
        color={'#11aa33'}
        options={options}
        selected={selectedValue}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {setSelectedValue(e.target.value)}}
        dark={dark}
      />

      <RadioGroup
        color={'#11aa33'}
        options={options}
        selected={'foo'}
        disabled
        dark={dark}
      />
    </PreviewRow>
  );
}
