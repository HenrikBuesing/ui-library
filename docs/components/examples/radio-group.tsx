'use client';
import {RadioGroup, RadioOption} from '@hbuesing/ui-library';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import React, {type ChangeEvent, useId} from 'react';
import {PreviewRow} from './preview-layout';

const options: RadioOption[] = [
  {label: 'Foo', value: 'foo'},
  {label: 'Bar', value: 'bar'},
  {label: 'Baz', value: 'baz'}
];

export default function DefaultGroup() {
  const dark = usePreviewDarkMode();
  const groupName = useId();
  const [selectedValue, setSelectedValue] = React.useState('foo');

  return (
    <PreviewRow>
      <RadioGroup name={groupName} options={options} selected={selectedValue} onChange={(e: ChangeEvent<HTMLInputElement>) => {setSelectedValue(e.target.value)}} dark={dark}/>
    </PreviewRow>
  );
}

export function GroupDirection() {
  const dark = usePreviewDarkMode();
  const groupName = useId();
  const [rowValue, setRowValue] = React.useState('foo');
  const [colValue, setColValue] = React.useState('foo');

  return (
    <>
      <PreviewRow>
        <RadioGroup name={`${groupName}-row`} direction={'row'} options={options} selected={rowValue} onChange={(e: ChangeEvent<HTMLInputElement>) => {setRowValue(e.target.value)}} dark={dark}/>
      </PreviewRow>

      <PreviewRow>
        <RadioGroup name={`${groupName}-column`} direction={'column'} options={options} selected={colValue} onChange={(e: ChangeEvent<HTMLInputElement>) => {setColValue(e.target.value)}} dark={dark}/>
      </PreviewRow>
    </>
  );
}

export function GroupInactive() {
  const dark = usePreviewDarkMode();
  const groupName = useId();

  const disabled: RadioOption[] = [
    {label: 'Foo', value: 'foo'},
    {label: 'Bar', value: 'bar'},
    {label: 'Baz', value: 'baz', disabled: true},
  ];

  const [selectedValue, setSelectedValue] = React.useState('foo');

  return (
    <PreviewRow>
      <RadioGroup name={groupName} options={disabled} selected={selectedValue} onChange={(e: ChangeEvent<HTMLInputElement>) => {setSelectedValue(e.target.value)}} dark={dark}/>
      <RadioGroup name={`${groupName}-disabled`} options={disabled} disabled dark={dark}/>
    </PreviewRow>
  );
}

export function GroupColor() {
  const dark = usePreviewDarkMode();
  const groupName = useId();
  const [selectedValue, setSelectedValue] = React.useState('foo');

  return (
    <PreviewRow>
      <RadioGroup
        name={groupName}
        color={'#11aa33'}
        options={options}
        selected={selectedValue}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {setSelectedValue(e.target.value)}}
        dark={dark}
      />

      <RadioGroup
        name={`${groupName}-disabled`}
        color={'#11aa33'}
        options={options}
        selected={'foo'}
        disabled
        dark={dark}
      />
    </PreviewRow>
  );
}
