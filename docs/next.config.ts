import {createMDX} from 'fumadocs-mdx/next';
import {NextConfig} from 'next';

const withMDX = createMDX();

const config: NextConfig = {
  agentRules: false,
  reactStrictMode: true,
  experimental: {
    agentFeedback: false,
    agentUpgrade: false,
  },
  async redirects() {
    return [
      {source: '/docs', destination: '/docs/getting-started', permanent: true},
      {source: '/docs.md', destination: '/docs/getting-started.md', permanent: true},
      {source: '/og/docs/image.png', destination: '/og/docs/getting-started/image.png', permanent: true},
    ];
  },
  async rewrites() {
    return [
      {
        source: '/docs/:path*.md',
        destination: '/llms.mdx/docs/:path*.md',
      },
      {
        source: '/docs/:path*.txt',
        destination: '/llms.mdx/docs/:path*.txt',
      },
    ];
  }
};

export default withMDX(config);