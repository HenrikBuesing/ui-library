'use client';
import {Button, Dialog, DialogContent, DialogControls, DialogTitle} from '@hbuesing/ui-library';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {PreviewRow} from './preview-layout';
import React, {useState} from 'react';

export default function Content() {
  return (
    <DialogContent>Dialog content</DialogContent>
  );
}

export function DialogContentBasic() {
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
          <Button variant={'text'} onClick={() => {setIsVisible(false)}}>Close</Button>
        </DialogControls>
      </Dialog>
    </PreviewRow>
  );
}

export function DialogDivider() {
  const dark = usePreviewDarkMode();
  const [isVisible, setIsVisible] = useState(false);

  return (
    <PreviewRow>
      <Button variant={'outlined'} dark={dark} onClick={() => setIsVisible(true)}>Show Dialog</Button>

      <Dialog size={'small'} open={isVisible} onCancel={() => setIsVisible(false)} dark={dark}>
        <DialogTitle>Title</DialogTitle>

        <DialogContent divider>
          <span>The dialog content is separated from the title and the controls</span>
          <p>Additional dialog context</p>
        </DialogContent>

        <DialogControls>
          <Button variant={'text'} onClick={() => {setIsVisible(false)}}>Close</Button>
        </DialogControls>
      </Dialog>
    </PreviewRow>
  );
}

export function DialogAC() {
  const dark = usePreviewDarkMode();
  const [isVisible, setIsVisible] = useState(false);

  return (
    <PreviewRow>
      <Button variant={'outlined'} dark={dark} onClick={() => setIsVisible(true)}>Show Dialog</Button>

      <Dialog size={'small'} describedby={'dialog-content'} open={isVisible} onCancel={() => setIsVisible(false)} dark={dark}>
        <DialogTitle>Title</DialogTitle>

        <DialogContent id={'dialog-content'}>
          Dialog content
        </DialogContent>

        <DialogControls>
          <Button variant={'text'} onClick={() => {setIsVisible(false)}}>Close</Button>
        </DialogControls>
      </Dialog>
    </PreviewRow>
  );
}
