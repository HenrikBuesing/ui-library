'use client';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {PreviewRow, PreviewStack} from './preview-layout';
import {Skeleton} from '@hbuesing/ui-library';
import React from 'react';

export default function DefaultSkeleton() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewStack>
      <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
        <Skeleton width={'2rem'} height={'2rem'} radius={'50%'} dark={dark}/>
        <Skeleton width={'15rem'} dark={dark}/>
      </div>

      <Skeleton height={'9rem'} radius={'5px'} dark={dark}/>
      <Skeleton width={'75%'} radius={'15px'} dark={dark}/>
    </PreviewStack>
  );
}

export function SkeletonSize() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Skeleton height={'7rem'} width={'12rem'} dark={dark}/>
      <Skeleton height={'10rem'} width={'5rem'} dark={dark}/>
    </PreviewRow>
  )
}

export function SkeletonAnim() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewStack>
      <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
        <Skeleton width={'2rem'} height={'2rem'} radius={'50%'} dark={dark} disableAnimation/>
        <Skeleton width={'15rem'} dark={dark} disableAnimation/>
      </div>

      <Skeleton height={'9rem'} radius={'5px'} dark={dark} disableAnimation/>
      <Skeleton width={'75%'} radius={'15px'} dark={dark} disableAnimation/>
    </PreviewStack>
  );
}

export function SkeletonRadius() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Skeleton height={'5rem'} width={'5rem'} dark={dark}/>
      <Skeleton height={'5rem'} width={'5rem'} radius={'5px'} dark={dark}/>
      <Skeleton height={'5rem'} width={'5rem'} radius={'25%'} dark={dark}/>
      <Skeleton height={'5rem'} width={'5rem'} radius={'50%'} dark={dark}/>
    </PreviewRow>
  );
}
