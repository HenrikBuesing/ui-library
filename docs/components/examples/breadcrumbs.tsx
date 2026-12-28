'use client';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {PreviewRow, PreviewStack} from './preview-layout';
import {Breadcrumbs} from '@hbuesing/ui-library';
import Link from 'next/link';

export default function BreadcrumbsDefault() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Breadcrumbs dark={dark}>
        <Link href="/docs">Documentation</Link>
        <Link href="/docs/components">Components</Link>
        <span>Breadcrumbs</span>
      </Breadcrumbs>
    </PreviewRow>
  );
}

export function BreadcrumbHighlight() {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Breadcrumbs dark={dark} highlightLast>
        <Link href="/docs">Documentation</Link>
        <Link href="/docs/components">Components</Link>
        <span>Breadcrumbs</span>
      </Breadcrumbs>
    </PreviewRow>
  );
}

export function BreadcrumbSeparator() {
  const dark = usePreviewDarkMode();

  const icon = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" width="16" height="16" fill={'#787878'}>
    <path d="M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/>
  </svg>

  return (
    <PreviewStack>
      <Breadcrumbs dark={dark} separator={'-'}>
        <Link href="/docs">Documentation</Link>
        <Link href="/docs/components">Components</Link>
        <span>Breadcrumbs</span>
      </Breadcrumbs>

      <Breadcrumbs dark={dark} separator={icon}>
        <Link href="/docs">Documentation</Link>
        <Link href="/docs/components">Components</Link>
        <span>Breadcrumbs</span>
      </Breadcrumbs>
    </PreviewStack>
  );
}

export function BreadcrumbHidden({custom} : {custom?: boolean}) {
  const dark = usePreviewDarkMode();

  return (
    <PreviewRow>
      <Breadcrumbs dark={dark} beforeCollapse={custom ? 3 : 1} afterCollapse={custom ? 1 : 2}>
        <span>Documentation</span>
        <span>Foo</span>
        <span>Bar</span>
        <span>Lorem</span>
        <span>Ipsum</span>
        <span>Components</span>
        <span>Breadcrumbs</span>
      </Breadcrumbs>
    </PreviewRow>
  );
}
