'use client';
import {Button, Dialog, DialogContent, DialogControls, DialogTitle} from '@hbuesing/ui-library';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {PreviewRow} from './preview-layout';
import React, {useState} from 'react';

export default function Title() {
  return (
    <DialogTitle>Dialog title</DialogTitle>
  );
};

export function DialogTitleBasic() {
  const dark = usePreviewDarkMode();
  const [isVisible, setIsVisible] = useState(false);

  return (
    <PreviewRow>
      <Button variant={'outlined'} dark={dark} onClick={() => {setIsVisible(true)}}>Show Dialog</Button>

      <Dialog size={'small'} open={isVisible} dark={dark} onCancel={() => setIsVisible(false)}>
        <DialogTitle>Dialog title</DialogTitle>

        <DialogContent>Content</DialogContent>

        <DialogControls>
          <Button variant={'outlined'} onClick={() => {setIsVisible(false)}}>Close</Button>
        </DialogControls>
      </Dialog>
    </PreviewRow>
  );
}

export function DialogTitleColor({color}: { color: 'success' | 'warning' | 'error' | 'info' | `#${string}` }) {
  const dark = usePreviewDarkMode();
  const [isVisible, setIsVisible] = useState(false);

  return (
    <>
      <Button variant={'outlined'} dark={dark} onClick={() => {setIsVisible(true)}}>Show Dialog</Button>

      <Dialog size={'small'} open={isVisible} dark={dark} onCancel={() => setIsVisible(false)}>
        <DialogTitle color={color}>Dialog title</DialogTitle>

        <DialogContent>Content</DialogContent>

        <DialogControls>
          <Button variant={'outlined'} onClick={() => {setIsVisible(false)}}>Close</Button>
        </DialogControls>
      </Dialog>
    </>
  )
}

export function DialogAC() {
  const dark = usePreviewDarkMode();
  const [isVisible, setIsVisible] = useState(false);

  return (
    <PreviewRow>
      <Button variant={'outlined'} dark={dark} onClick={() => {setIsVisible(true)}}>Show Dialog</Button>

      <Dialog size={'small'} open={isVisible} dark={dark} labelledby={'dialog-title'} onCancel={() => setIsVisible(false)}>
        <DialogTitle id={'dialog-title'}>Dialog title</DialogTitle>

        <DialogContent>Content</DialogContent>

        <DialogControls>
          <Button variant={'outlined'} onClick={() => {setIsVisible(false)}}>Close</Button>
        </DialogControls>
      </Dialog>
    </PreviewRow>
  );
}
