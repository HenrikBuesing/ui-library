import {HomeLayout} from 'fumadocs-ui/layouts/home';
import {baseOptions} from '@/lib/layout.shared';
import {docsRoute} from '@/lib/shared';

export default function Layout({children}: LayoutProps<'/'>) {
  const options = baseOptions();

  return (
    <HomeLayout
      {...options}
      links={[{text: 'Components', url: docsRoute + '/components'}, ...(options.links ?? [])]}
    >
      {children}
    </HomeLayout>
  );
}
