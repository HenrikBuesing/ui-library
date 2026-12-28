'use client';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {PreviewRow} from './preview-layout';
import {Switch} from '@hbuesing/ui-library';
import React from 'react';

export default function DefaultSwitch() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Switch aria-label={'Wi-Fi'} dark={dark}/>
      <Switch aria-label={'Bluetooth'} dark={dark} disabled/>
      <Switch aria-label={'Auto-save'} defaultChecked dark={dark}/>
      <Switch aria-label={'Notifications'} defaultChecked dark={dark} disabled/>
    </PreviewRow>
  );
}

export function SwitchSize() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Switch dark={dark} size={'small'}/>
      <Switch dark={dark} size={'medium'}/>
      <Switch dark={dark} size={'large'}/>
    </PreviewRow>
  );
}

export function ColorSwitch() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Switch defaultChecked dark={dark} color={'info'}/>
      <Switch defaultChecked dark={dark} color={'success'}/>
      <Switch defaultChecked dark={dark} color={'warning'}/>
      <Switch defaultChecked dark={dark} color={'error'}/>
      <Switch defaultChecked dark={dark} color={'mediumpurple'}/>
      <Switch defaultChecked dark={dark} color={'#0f7488'}/>
    </PreviewRow>
  );
}
