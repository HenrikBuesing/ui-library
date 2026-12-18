import {gettingStartedRoute, gitConfig} from '@/lib/shared';
import Link from 'next/link';

export default function NotFound() {
  const issueUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}/issues/new?labels=documentation`;

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-12 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      
      <p className="text-fd-muted-foreground">The requested page could not be found.</p>
      
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href={gettingStartedRoute}
          className="rounded-lg bg-fd-primary px-4 py-2 font-medium text-fd-primary-foreground"
        >
          Back to docs
        </Link>
        
        <Link href={issueUrl} className="rounded-lg border border-fd-border px-4 py-2 font-medium">
          Submit an issue
        </Link>
      </div>
    </main>
  );
}
