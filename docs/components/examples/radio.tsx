'use client';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {PreviewRow} from './preview-layout';
import {Radio} from '@hbuesing/ui-library';
import React from 'react';

export default function DefaultRadio() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Radio name={'showcase-1'} value={'foo'} defaultChecked dark={dark}/>
      <Radio name={'showcase-1'} value={'bar'} dark={dark}/>
      <Radio name={'showcase-1'} value={'baz'} disabled dark={dark}/>
    </PreviewRow>
  );
}

export function RadioContent() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Radio name={'showcase-2'} value={'foo'} defaultChecked dark={dark}>First option</Radio>
      <Radio name={'showcase-2'} value={'bar'} dark={dark}>Second option</Radio>
      <Radio name={'showcase-2'} value={'baz'} disabled dark={dark}>Disabled option</Radio>
    </PreviewRow>
  );
}

export function RadioColor() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Radio name={'foo'} value={'foo'} defaultChecked color={'red'} dark={dark}/>
      <Radio name={'abc'} value={'abc'} defaultChecked color={'#11aa33'} dark={dark}/>
      <Radio name={'bar'} value={'bar'} defaultChecked color={'rgb(181,46,213)'} dark={dark}/>
      <Radio name={'baz'} value={'baz'} defaultChecked color={'rgb(0,0,0)'} disabled dark={dark}/>
    </PreviewRow>
  );
}
