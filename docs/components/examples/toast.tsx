'use client';
import {Button, ToastProvider, useToastContext, ToastOptions} from '@hbuesing/ui-library';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {PreviewStack} from './preview-layout';
import React, {ReactNode} from 'react';

export function SimpleToast({options}: { options?: ToastOptions }) {
  const dark = usePreviewDarkMode();
  const {queueToast} = useToastContext();

  return (
    <PreviewStack>
      <Button variant={'outlined'} dark={dark} onClick={() => {
        queueToast('Toast notification', options)
      }}>
        Show toast
      </Button>
    </PreviewStack>
  );
}

function ToastVariant() {
  const dark = usePreviewDarkMode();
  const {queueToast} = useToastContext();

  function addToasts() {
    queueToast('Default toast');
    queueToast('Info toast', {variant: 'info'});
    queueToast('Success toast', {variant: 'success'});
    queueToast('Warning toast', {variant: 'warning'});
    queueToast('Error toast', {variant: 'error'});
  }

  return (
    <PreviewStack>
      <Button variant={'outlined'} dark={dark} onClick={() => {addToasts()}}>
        Show toast
      </Button>
    </PreviewStack>
  );
}

export default function Provider({children}: { children: ReactNode }) {
  const dark = usePreviewDarkMode();

  return (
    <ToastProvider dark={dark}>
      {children}
    </ToastProvider>
  );
}

export function ProviderAlign({children}: { children: ReactNode }) {
  const dark = usePreviewDarkMode();

  return (
    <ToastProvider alignment={{vertical: 'top', horizontal: 'right'}} dark={dark}>
      {children}
    </ToastProvider>
  );
}

export function ProviderVariant() {
  const dark = usePreviewDarkMode();

  return (
    <ToastProvider dark={dark} limit={5} timeout={7000}>
      <ToastVariant/>
    </ToastProvider>
  );
}

export function TestButton() {
  const dark = usePreviewDarkMode();
  const {closeToast} = useToastContext();

  return (
    <Button variant={'text'} dark={dark} onClick={() => closeToast()}>Close all</Button>
  );
}

function alerting() {
  alert('toast callback')
}

export function ToastWithCloseCallback() {
  return <SimpleToast options={{closeCallback: alerting}}/>;
}
