import {createGetUrl} from 'fumadocs-core/source';

export const appName = 'UI Library';
export const docsRoute = '/docs';
export const gettingStartedRoute = docsRoute + '/getting-started';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'HenrikBuesing',
  repo: 'ui-library',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return {segments, url: getImageUrl(segments, page.locale)};
}
