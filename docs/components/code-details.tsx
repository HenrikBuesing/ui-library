'use client';
import {DynamicCodeBlock} from 'fumadocs-ui/components/dynamic-codeblock';
import {usePreviewDarkMode} from './examples/use-preview-dark-mode';
import {Details} from '@hbuesing/ui-library';

export function CodeDetails({code, lang}: { code: string; lang: string }) {
  const dark = usePreviewDarkMode();

  return (
    <div className="not-prose my-4">
      <Details summary="Show code" dark={dark} divider>
        <DynamicCodeBlock lang={lang} code={code}/>
      </Details>
    </div>
  );
}
