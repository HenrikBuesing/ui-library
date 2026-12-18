import type {ReactNode} from 'react';

export function PreviewRow({children}: { children: ReactNode }) {
  return <div className="not-prose my-4 flex flex-wrap items-center gap-3">{children}</div>;
}

export function PreviewStack({children}: { children: ReactNode }) {
  return <div className="not-prose my-4 flex flex-col gap-4">{children}</div>;
}

export function PreviewColumn({children}: { children: ReactNode }) {
  return <div className="flex flex-col gap-4">{children}</div>;
}
