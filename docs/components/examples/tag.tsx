'use client';
import {PreviewColumn, PreviewRow} from './preview-layout';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {Tag} from '@hbuesing/ui-library';
import React from 'react';

export default function Tags() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Tag variant={'filled'} label={'Info tag'} color={'info'} dark={dark}/>
    </PreviewRow>
  );
}

export function TagContent() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Tag label={'Label prop'} variant={'filled'} color={'info'} dark={dark}/>

      <Tag variant={'filled'} color={'info'} dark={dark}>
        <span>React Children</span>
      </Tag>
    </PreviewRow>
  );
}

export function TagVariant() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Tag variant={'filled'} label={'Filled tag'} color={'info'} dark={dark}/>

      <Tag variant={'outlined'} label={'Outlined tag'} color={'info'} dark={dark}/>
    </PreviewRow>
  );
}

export function TagElevation() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Tag variant={'filled'} label={'Elevated'} color={'info'} elevated dark={dark}/>

      <Tag variant={'outlined'} label={'Elevated'} color={'info'} elevated dark={dark}/>
    </PreviewRow>
  );
}

export function TagSize() {
  const dark = usePreviewDarkMode();

  return (
    <>
      <PreviewRow>
        <Tag variant={'filled'} label={'Small tag'} color={'info'} size={'small'} dark={dark}/>
        <Tag variant={'filled'} label={'Medium tag'} color={'info'} size={'medium'} dark={dark}/>
        <Tag variant={'filled'} label={'Large tag'} color={'info'} size={'large'} dark={dark}/>
      </PreviewRow>

      <PreviewRow>
        <Tag variant={'outlined'} label={'Small tag'} color={'info'} size={'small'} dark={dark}/>
        <Tag variant={'outlined'} label={'Medium tag'} color={'info'} size={'medium'} dark={dark}/>
        <Tag variant={'outlined'} label={'Large tag'} color={'info'} size={'large'} dark={dark}/>
      </PreviewRow>
    </>
  );
}

export function TagColor() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <PreviewColumn>
        <Tag label={'Info'} variant={'filled'} color={'info'} dark={dark}/>
        <Tag label={'Info'} variant={'outlined'} color={'info'} dark={dark}/>
      </PreviewColumn>

      <PreviewColumn>
        <Tag label={'Success'} variant={'filled'} color={'success'} dark={dark}/>
        <Tag label={'Success'} variant={'outlined'} color={'success'} dark={dark}/>
      </PreviewColumn>

      <PreviewColumn>
        <Tag label={'Warning'} variant={'filled'} color={'warning'} dark={dark}/>
        <Tag label={'Warning'} variant={'outlined'} color={'warning'} dark={dark}/>
      </PreviewColumn>

      <PreviewColumn>
        <Tag label={'Error'} variant={'filled'} color={'error'} dark={dark}/>
        <Tag label={'Error'} variant={'outlined'} color={'error'} dark={dark}/>
      </PreviewColumn>

      <PreviewColumn>
        <Tag label={'Custom'} variant={'filled'} color={'#c322a7'} dark={dark}/>
        <Tag label={'Custom'} variant={'outlined'} color={'#c322a7'} dark={dark}/>
      </PreviewColumn>

      <PreviewColumn>
        <Tag label={'Custom'} variant={'filled'} color={'#63d5c5'} dark={dark}/>
        <Tag label={'Custom'} variant={'outlined'} color={'#63d5c5'} dark={dark}/>
      </PreviewColumn>
    </PreviewRow>
  );
}

export function ClickTag() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Tag label={'Clickable tag'} variant={'filled'} color={'info'} dark={dark} onClick={() => {
        alert('tag clicked')
      }}/>
      <Tag label={'Clickable tag'} variant={'outlined'} color={'info'} dark={dark} onClick={() => {
        alert('tag clicked')
      }}/>
    </PreviewRow>
  );
}

export function DeleteTag() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Tag label={'Deletable tag'} variant={'filled'} color={'info'} dark={dark} onDelete={() => {
        alert('delete clicked')
      }}/>
      <Tag label={'Deletable tag'} variant={'outlined'} color={'info'} dark={dark} onDelete={() => {
        alert('delete clicked')
      }}/>
    </PreviewRow>
  );
}

export function LinkTag() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Tag label={'Link tag'} variant={'filled'} color={'info'} dark={dark} href={'#link'}/>
      <Tag label={'Link tag'} variant={'outlined'} color={'info'} dark={dark} href={'#link'}/>
    </PreviewRow>
  );
}