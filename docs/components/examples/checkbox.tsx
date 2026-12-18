'use client';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import React, {ChangeEvent, useState} from 'react';
import {Checkbox} from '@hbuesing/ui-library';
import {PreviewRow} from './preview-layout';

export default function DefaultCheck(){
  const dark = usePreviewDarkMode();
  const [checked, setChecked] = useState(false);

  return (
    <PreviewRow>
      <Checkbox checked={checked} onChange={(e: ChangeEvent<HTMLInputElement>) => setChecked(e.target.checked)} dark={dark}/>
      <Checkbox defaultChecked dark={dark}/>
      <Checkbox disabled dark={dark}/>
      <Checkbox defaultChecked disabled dark={dark}/>
    </PreviewRow>
  );
}

export function ChecksContent() {
  const dark = usePreviewDarkMode();
  const [checked, setChecked] = useState(true);

  return (
    <PreviewRow>
      <Checkbox checked={checked} onChange={(e: ChangeEvent<HTMLInputElement>) => {setChecked(e.target.checked)}} dark={dark}>
        Checkbox content
      </Checkbox>

      <Checkbox disabled dark={dark}>
        Disabled checkbox content
      </Checkbox>
    </PreviewRow>
  );
}

export function ChecksColored() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Checkbox color={'red'} defaultChecked dark={dark}/>
      <Checkbox color={'#11aa33'} defaultChecked dark={dark}/>
      <Checkbox color={'#1694d8'} defaultChecked dark={dark}/>
      <Checkbox color={'rgb(181,46,213)'} defaultChecked dark={dark}/>
      <Checkbox color={'rgb(0,0,0)'} defaultChecked disabled dark={dark}/>
    </PreviewRow>
  )
}
