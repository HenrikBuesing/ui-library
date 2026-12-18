import {RootProvider} from 'fumadocs-ui/provider/next';
import {Roboto_Flex} from 'next/font/google';
import '@hbuesing/ui-library/index.css';
import {appName} from '@/lib/shared';
import type {Metadata} from 'next';
import './global.css';

const roboto = Roboto_Flex({
  weight: ['200', '300', '400', '500', '700'],
  style: ['normal'],
  subsets: ['latin'],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ui-library.hbsng.com'),
  title: {default: appName, template: '%s | ' + appName},
  description: 'Documentation for the UI Library React component package.',
};

export default function Layout({children}: LayoutProps<'/'>) {
  return (
    <html lang="en" className={roboto.className} suppressHydrationWarning>
    <body className="flex flex-col min-h-screen">
    <RootProvider>{children}</RootProvider>
    </body>
    </html>
  );
}
