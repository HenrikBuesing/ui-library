import {afterAll, beforeAll, describe, expect, test, vi} from 'vitest';
import {fireEvent, render, screen} from '@testing-library/react';
import {DialogControls} from './dialogControls';
import {DialogContent} from './dialogContent';
import {DialogTitle} from './dialogTitle';
import {Dialog} from './dialog';

// currently native html dialog elements are not supported in jsdom.
// this is a workaround to test the dialog component
// open issue: https://github.com/jsdom/jsdom/issues/3294
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {this.open = true};
  HTMLDialogElement.prototype.close = function () {this.open = false};
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

afterAll(() => {vi.restoreAllMocks()});

describe('dialog', () => {
  test('opens and closes with the open prop and releases the scroll lock', () => {
    const {rerender} = render(<Dialog open={false} disableEscapeKey>Dialog content</Dialog>);
    const dialog = screen.getByRole<HTMLDialogElement>('dialog', {hidden: true});

    expect(dialog.open).toBe(false);

    rerender(<Dialog open={true} disableEscapeKey>Dialog content</Dialog>);
    expect(screen.getByRole('dialog')).toBe(dialog);
    expect(dialog.open).toBe(true);
    expect(document.body.style.position).toEqual('fixed');

    rerender(<Dialog open={false} disableEscapeKey>Dialog content</Dialog>);
    expect(dialog.open).toBe(false);
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.body.style.position).toBe('');
  });

  test('prevents the default Escape action when disableEscapeKey is set', () => {
    render(<Dialog open={true} disableEscapeKey><button type={'button'}>Inside</button></Dialog>);
    const button = screen.getByRole('button', {name: 'Inside'});

    expect(fireEvent.keyDown(button, {key: 'Escape'})).toBe(false);
    expect(fireEvent.keyDown(button, {key: 'Enter'})).toBe(true);
  });

  test('allows Escape and forwards the native cancel event to onCancel', () => {
    const onCancel = vi.fn();
    render(<Dialog open={true} onCancel={onCancel}>Dialog content</Dialog>);
    const dialog = screen.getByRole('dialog');

    expect(fireEvent.keyDown(dialog, {key: 'Escape'})).toBe(true);
    fireEvent(dialog, new Event('cancel', {cancelable: true}));

    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  test('calls onClickBackdrop only for a press directly on the dialog', () => {
    const onClickBackdrop = vi.fn();
    render(<Dialog open={true} disableEscapeKey onClickBackdrop={onClickBackdrop}>
      <button type={'button'}>Inside</button>
    </Dialog>);

    fireEvent.mouseDown(screen.getByRole('button', {name: 'Inside'}));
    expect(onClickBackdrop).not.toHaveBeenCalled();

    fireEvent.mouseDown(screen.getByRole('dialog'));
    expect(onClickBackdrop).toHaveBeenCalledTimes(1);
  });

  test('should render dialog with aria attributes', () => {
    render(<Dialog open={true} disableEscapeKey labelledby={'label'} describedby={'content'} ariaModal={true}><div>test content</div></Dialog>);

    const dialog = document.body.getElementsByClassName('dialog')[0] as HTMLDialogElement;
    
    expect(dialog.ariaModal).toBeTruthy();
    expect(dialog.getAttribute('aria-labelledby')).toEqual('label');
    expect(dialog.getAttribute('aria-describedby')).toEqual('content');
  });

  test('should render dialog in dark mode', () => {
    render(<Dialog disableEscapeKey open={true} dark={true}><div>test content</div></Dialog>);

    const dialog = document.body.getElementsByClassName('dialog')[0];
    expect(dialog.className).toMatch(/\bdark\b/);
  });

  test('should render small dialog', () => {
    render(<Dialog disableEscapeKey open={true} size={'small'}><div>test content</div></Dialog>);

    const dialog = document.body.getElementsByClassName('dialog')[0];
    expect(dialog.className).toMatch(/\bsmall\b/);
  });

  test('should render medium dialog', () => {
    render(<Dialog disableEscapeKey open={true} size={'medium'}><div>test content</div></Dialog>);

    const dialog = document.body.getElementsByClassName('dialog')[0];
    expect(dialog.className).toMatch(/\bmedium\b/);
  });

  test('should render large dialog', () => {
    render(<Dialog disableEscapeKey open={true} size={'large'}><div>test content</div></Dialog>);

    const dialog = document.body.getElementsByClassName('dialog')[0];
    expect(dialog.className).toMatch(/\blarge\b/);
  });
});

describe('dialog components', () => {
  test('should render dialog title', () => {
    const {container} = render(<DialogTitle>Title</DialogTitle>);
    
    const title = container.getElementsByClassName('title')[0];
    expect(title.textContent).toEqual('Title');
  });

  test('should render dialog title with id', () => {
    const {container} = render(<DialogTitle id={'test-id'}>Title</DialogTitle>);

    const title = container.getElementsByClassName('title')[0];
    expect(title.id).toEqual('test-id');
  });

  test('should render dialog title with color', () => {
    const {container} = render(<DialogTitle color={'info'}>Title</DialogTitle>);

    const title = container.getElementsByClassName('title')[0];
    expect(title.className).match(/\binfo\b/);
  });
  
  test('should render dialog content', () => {
    const {container} = render(<DialogContent>Content</DialogContent>);

    const content = container.getElementsByClassName('content')[0];
    expect(content.textContent).toEqual('Content');
  });

  test('should render dialog content with id', () => {
    const {container} = render(<DialogContent id={'test-id'}>Content</DialogContent>);

    const content = container.getElementsByClassName('content')[0];
    expect(content.id).toEqual('test-id');
  });

  test('should render dialog content with divider', () => {
    const {container} = render(<DialogContent divider>Content</DialogContent>);

    const content = container.getElementsByClassName('content')[0];
    expect(content.className).match(/\bdivider\b/);
  });

  test('should render dialog controls', () => {
    const {container} = render(<DialogControls>Controls</DialogControls>);

    const controls = container.getElementsByClassName('controls')[0];
    expect(controls.textContent).toEqual('Controls');
  });

  test('should render dialog controls with position', () => {
    const {container} = render(<DialogControls position={'space-between'}>Controls</DialogControls>);

    const controls = container.getElementsByClassName('controls')[0];
    expect(controls.className).match(/\bspace-between\b/);
  });
});