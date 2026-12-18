'use client';
import {useTheme} from 'fumadocs-ui/provider/base';
import {useSyncExternalStore} from 'react';

const subscribe = () => () => {
};

export function usePreviewDarkMode() {
  const {resolvedTheme} = useTheme();
  // The stored theme is only available after hydration.
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  return hydrated && resolvedTheme === 'dark';
}
