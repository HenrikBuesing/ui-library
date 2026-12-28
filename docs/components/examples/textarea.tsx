'use client';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {Textarea} from '@hbuesing/ui-library';
import {PreviewRow} from './preview-layout';
import React from 'react';

export default function DefaultTextarea() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Textarea label={'Textarea'} rows={1} dark={dark}/>
    </PreviewRow>
  );
}

export function TextareaResize() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Textarea label={'Textarea'} rows={5} cols={50} resize={'none'} dark={dark}/>
    </PreviewRow>
  );
}

export function TextAreaValidate() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Textarea label={'Textarea'} rows={1} cols={75} resize={'vertical'} error helpText={'Additional information about the textarea or error'} defaultValue={'Error'} dark={dark}/>
    </PreviewRow>
  )
}
