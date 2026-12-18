import {type InternalToast, type ToasterContext, type ToasterProps, type ToastOptions, type ToastProps, type ToastQueue, type ToastRef} from './types';
import {createContext, createRef, useContext, useEffect, useState} from 'react';
import cls from '@utils/conditionalClass';
import styles from './toast.module.scss';
import generateKey from '@utils/getId';
import {Toast} from './toast';

const initial: ToasterContext = {
  queueToast: () => {throw new Error('You must wrap your component tree with <ToastProvider> in order to use the queueToast function.')},
  closeToast: () => {throw new Error('You must wrap your component tree with <ToastProvider> in order to use the closeToast function.')}
};

const ToasterContext = createContext<ToasterContext>(initial);

export function ToastProvider(props: ToasterProps) {
  const {
    alignment = {horizontal: 'left', vertical: 'bottom'},
    children,
    dark = false,
    dismissible = false,
    limit = 4,
    timeout = 5000,
  } = props;

  const toastLimit = Math.max(1, Math.floor(limit) || 1);
  const [queue, setQueue] = useState<ToastQueue>({visible: [], pending: [], limit: toastLimit});

  function fillAvailableSlots(visible: InternalToast[], pending: InternalToast[], limit: number): ToastQueue {
    const availableSlots = Math.max(0, limit - visible.length);

    return {
      visible: [...visible, ...pending.slice(0, availableSlots)],
      pending: pending.slice(availableSlots),
      limit,
    };
  }

  function queueToast(message: string, opt?: ToastOptions) {
    const toast = createToast(message, opt);
    setQueue(current => {
      const pending = [...current.pending, toast].slice(-toastLimit);
      return fillAvailableSlots(current.visible, pending, toastLimit);
    });

    return toast.id;
  }

  function createToast(message: string, opt?: ToastOptions): InternalToast {
    const id = generateKey();
    const ref = createRef<ToastRef>();

    const props: ToastProps = {
      action: opt?.action,
      closeCallback: () => {onToastClosed(id, opt?.closeCallback)},
      dark: opt?.dark ?? dark,
      dismissible: opt?.dismissible ?? dismissible,
      id,
      message,
      timeout: opt?.timeout ?? timeout,
      variant: opt?.variant,
    };

    return {id, props, ref};
  }

  function closeToast(id?: string) {
    // if no id is provided, close all toasts
    if (!id) return queue.visible.forEach(toast => {
      toast.ref.current?.close();
    });

    const toast = queue.visible.find(toast => toast.id === id);

    toast?.ref.current?.close();
  }

  function onToastClosed(id: string, callback?: () => void) {
    setQueue(current => fillAvailableSlots(
      current.visible.filter(toast => toast.id !== id),
      current.pending,
      current.limit
    ));
    callback?.();
  }

  function setAlignment() {
    const h = alignment.horizontal, v = alignment.vertical;

    return h === 'center' && v === 'center' ? [styles.centerXY] : [
      h === 'center' ? styles.centerX : styles[h],
      v === 'center' ? styles.centerY : styles[v]
    ];
  }

  useEffect(() => {
    const overflow = queue.visible.length + queue.pending.length - queue.limit;
    if (overflow <= 0) return;

    for (const toast of queue.visible.slice(0, overflow)) {
      toast.ref.current?.close();
    }
  }, [queue]);

  return (
    <ToasterContext value={{queueToast, closeToast}}>
      {children}

      <div className={cls([styles.toaster, setAlignment()])}>
        {queue.visible.map((toast) =>
          <Toast {...toast.props} ref={toast.ref} key={toast.id}/>
        )}
      </div>
    </ToasterContext>
  );
}

export function useToastContext() {
  return useContext(ToasterContext);
}