'use client';
import {Button, Dialog, DialogContent, DialogControls, DialogTitle} from '@hbuesing/ui-library';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {PreviewRow} from './preview-layout';
import React, {useState} from 'react';

export default function DefaultDialog() {
  const dark = usePreviewDarkMode();
  const [isVisible, setIsVisible] = useState(false);

  return (
    <PreviewRow>
      <Button variant={'outlined'} dark={dark} onClick={() => {setIsVisible(true)}}>Show Dialog</Button>

      <Dialog dark={dark} open={isVisible} onCancel={() => {setIsVisible(false)}}>
        <DialogTitle>Simple dialog</DialogTitle>

        <DialogContent>
          <span>Dialog message</span>
          <span>Additional context</span>
        </DialogContent>

        <DialogControls>
          <Button variant={'text'} dark={dark} onClick={() => {setIsVisible(false)}}>Confirm</Button>

          <Button variant={'text'} color={'error'} dark={dark} onClick={() => {setIsVisible(false)}}>Cancel</Button>
        </DialogControls>
      </Dialog>
    </PreviewRow>
  );
}

export function DialogSize() {
  const dark = usePreviewDarkMode();
  const [showSmall, setShowSmall] = useState(false);
  const [showMedium, setShowMedium] = useState(false);
  const [showLarge, setShowLarge] = useState(false);

  return (
    <PreviewRow>
      <Button variant={'outlined'} dark={dark} onClick={() => {setShowSmall(true)}}>Small Dialog</Button>
      <Button variant={'outlined'} dark={dark} onClick={() => {setShowMedium(true)}}>Medium Dialog</Button>
      <Button variant={'outlined'} dark={dark} onClick={() => {setShowLarge(true)}}>large Dialog</Button>

      <Dialog dark={dark} open={showSmall} size={'small'} onCancel={() => {setShowSmall(false)}}>
        <DialogTitle>Simple dialog</DialogTitle>

        <DialogContent>
          <span>Dialog message</span>
          <span>Additional context</span>
        </DialogContent>

        <DialogControls>
          <Button variant={'text'} dark={dark} onClick={() => {setShowSmall(false)}}>Confirm</Button>

          <Button variant={'text'} color={'error'} dark={dark} onClick={() => {setShowSmall(false)}}>Cancel</Button>
        </DialogControls>
      </Dialog>

      <Dialog dark={dark} open={showMedium} size={'medium'} onCancel={() => {setShowMedium(false)}}>
        <DialogTitle>Simple dialog</DialogTitle>

        <DialogContent>
          <span>Dialog message</span>
          <span>Additional context</span>
        </DialogContent>

        <DialogControls>
          <Button variant={'text'} dark={dark} onClick={() => {setShowMedium(false)}}>Confirm</Button>

          <Button variant={'text'} color={'error'} dark={dark} onClick={() => {setShowMedium(false)}}>Cancel</Button>
        </DialogControls>
      </Dialog>

      <Dialog dark={dark} open={showLarge} size={'large'} onCancel={() => {setShowLarge(false)}}>
        <DialogTitle>Simple dialog</DialogTitle>

        <DialogContent>
          <span>Dialog message</span>
          <span>Additional context</span>
        </DialogContent>

        <DialogControls>
          <Button variant={'text'} dark={dark} onClick={() => {setShowLarge(false)}}>Confirm</Button>

          <Button variant={'text'} color={'error'} dark={dark} onClick={() => {setShowLarge(false)}}>Cancel</Button>
        </DialogControls>
      </Dialog>
    </PreviewRow>
  );
}

export function DialogESC() {
  const dark = usePreviewDarkMode();
  const [isVisible, setIsVisible] = useState(false);

  return (
    <PreviewRow>
      <Button variant={'outlined'} dark={dark} onClick={() => {setIsVisible(true)}}>Show Dialog</Button>

      <Dialog dark={dark} open={isVisible} disableEscapeKey>
        <DialogTitle>Simple dialog</DialogTitle>

        <DialogContent>
          <span>Dialog message</span>
          <span>Additional context</span>
        </DialogContent>

        <DialogControls>
          <Button variant={'text'} dark={dark} onClick={() => {setIsVisible(false)}}>Confirm</Button>

          <Button variant={'text'} color={'error'} dark={dark} onClick={() => {setIsVisible(false)}}>Cancel</Button>
        </DialogControls>
      </Dialog>
    </PreviewRow>
  );
}

export function DialogScroll() {
  const dark = usePreviewDarkMode();
  const [isVisible, setIsVisible] = useState(false);

  return (
    <PreviewRow>
      <Button variant={'outlined'} dark={dark} onClick={() => {setIsVisible(true)}}>Show Dialog</Button>

      <Dialog dark={dark} open={isVisible} scrollable onCancel={() => {setIsVisible(false)}}>
        <DialogTitle>Simple dialog</DialogTitle>

        <DialogContent>
          <span>Dialog message</span>
          <span>Additional context</span>
        </DialogContent>

        <DialogControls>
          <Button variant={'text'} dark={dark} onClick={() => {setIsVisible(false)}}>Confirm</Button>

          <Button variant={'text'} color={'error'} dark={dark} onClick={() => {setIsVisible(false)}}>Cancel</Button>
        </DialogControls>
      </Dialog>
    </PreviewRow>
  );
}

export function DialogAlert() {
  const dark = usePreviewDarkMode();
  const [isVisible, setIsVisible] = useState(false);

  return (
    <PreviewRow>
      <Button variant={'outlined'} dark={dark} onClick={() => {setIsVisible(true)}}>Show Dialog</Button>

      <Dialog dark={dark} open={isVisible} ariaModal labelledby={'dialog-title'} describedby={'dialog-content'}  onCancel={() => {setIsVisible(false)}}>
        <DialogTitle id={'dialog-title'}>Simple dialog</DialogTitle>

        <DialogContent>
          <span id={'dialog-content'}>This text will be used for the <q>aria-describedby</q> property</span>
          <span>Additional context</span>
        </DialogContent>

        <DialogControls>
          <Button variant={'text'} dark={dark} onClick={() => {setIsVisible(false)}}>Confirm</Button>

          <Button variant={'text'} color={'error'} dark={dark} onClick={() => {setIsVisible(false)}}>Cancel</Button>
        </DialogControls>
      </Dialog>
    </PreviewRow>
  );
}
