'use client';
import {Button, Dialog, DialogContent, DialogControls, DialogTitle} from '@hbuesing/ui-library';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {PreviewRow} from './preview-layout';
import React, {useState} from 'react';

export default function Controls() {
  return (
    <DialogControls>
      <Button variant={'filled'}>Button</Button>
    </DialogControls>
  );
}

export function DialogControlsBasic() {
  const dark = usePreviewDarkMode();
  const [isVisible, setIsVisible] = useState(false);

  return (
    <PreviewRow>
      <Button variant={'outlined'} dark={dark} onClick={() => setIsVisible(true)}>Show Dialog</Button>

      <Dialog size={'small'} open={isVisible} onCancel={() => setIsVisible(false)} dark={dark}>
        <DialogTitle>Title</DialogTitle>

        <DialogContent>
          Dialog content
        </DialogContent>

        <DialogControls>
          <Button variant={'text'} onClick={() => {setIsVisible(false)}}>Confirm</Button>
          <Button variant={'text'} color={'error'} onClick={() => {setIsVisible(false)}}>Cancel</Button>
        </DialogControls>
      </Dialog>
    </PreviewRow>
  );
}

export function DialogPos({position, content}: {position: 'start' | 'end' | 'space-between', content: string}) {
  const dark = usePreviewDarkMode();
  const [isVisible, setIsVisible] = useState(false);

  return (
    <>
      <Button variant={'outlined'} dark={dark} onClick={() => setIsVisible(true)}>{position.charAt(0).toUpperCase() + position.slice(1)}</Button>

      <Dialog size={'small'} open={isVisible} onCancel={() => setIsVisible(false)} dark={dark}>
        <DialogTitle>Title</DialogTitle>

        <DialogContent>
          {content}
        </DialogContent>

        <DialogControls position={position}>
          <Button variant={'text'} onClick={() => {setIsVisible(false)}}>Confirm</Button>
          <Button variant={'text'} color={'error'} onClick={() => {setIsVisible(false)}}>Cancel</Button>
        </DialogControls>
      </Dialog>
    </>
  );
}
