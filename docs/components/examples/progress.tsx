'use client';
import {CircularProgress, LinearProgress} from '@hbuesing/ui-library';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import React, {useEffect, useState} from 'react';
import {PreviewRow} from './preview-layout';

export default function CircleDefault() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <CircularProgress dark={dark}/>
    </PreviewRow>
  );
}

export function CircleSize() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <CircularProgress size={30} dark={dark}/>
      <CircularProgress size={50} dark={dark}/>
      <CircularProgress size={'70px'} dark={dark}/>
    </PreviewRow>
  );
}

export function CircleDeterminate() {
  const dark = usePreviewDarkMode();
  const [value, setValue] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setValue((prevProgress) => (prevProgress >= 100 ? 0 : prevProgress + 10));
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <PreviewRow>
      <CircularProgress value={25} dark={dark}/>
      <CircularProgress value={50} dark={dark}/>
      <CircularProgress value={75} dark={dark}/>
      <CircularProgress value={value} dark={dark}/>
    </PreviewRow>
  );
}

export function CircleColor() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <CircularProgress color={'info'} dark={dark}/>
      <CircularProgress color={'success'} dark={dark}/>
      <CircularProgress color={'warning'} dark={dark}/>
      <CircularProgress color={'error'} dark={dark}/>
      <CircularProgress color={'#ba26f8'} dark={dark}/>
    </PreviewRow>
  );
}

export function LinearDefault() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <LinearProgress dark={dark}/>
    </PreviewRow>
  );
}

export function LinearSize() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <LinearProgress height={3} dark={dark}/>
      <LinearProgress height={6} dark={dark}/>
      <LinearProgress height={'9px'} width={'8rem'} dark={dark}/>
    </PreviewRow>
  );
}

export function LinearDeterminate() {
  const dark = usePreviewDarkMode();
  const [value, setValue] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setValue((prevProgress) => (prevProgress >= 100 ? 0 : prevProgress + 10));
    }, 600);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <PreviewRow>
      <LinearProgress value={25} dark={dark}/>
      <LinearProgress value={50} dark={dark}/>
      <LinearProgress value={75} dark={dark}/>
      <LinearProgress value={value} dark={dark}/>
    </PreviewRow>
  );
}

export function LinearColor() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <LinearProgress color={'info'} dark={dark}/>
      <LinearProgress color={'success'} dark={dark}/>
      <LinearProgress color={'warning'} dark={dark}/>
      <LinearProgress color={'error'} dark={dark}/>
      <LinearProgress color={'#ba26f8'} dark={dark}/>
    </PreviewRow>
  );
}
