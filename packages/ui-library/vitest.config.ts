import {configDefaults, coverageConfigDefaults, defineConfig} from 'vitest/config';
import * as path from "node:path";

const exclude = [
  'esbuild.js',
  './src/index.ts',
  './src/*/**/*.scss',
  './src/*/**/index.ts',
  './src/*/**/types.ts',
  './src/components/**/*.stories.@(ts|tsx)'
];

export default defineConfig(
  {
    test: {
      globals: true,
      environment: 'jsdom',
      pool: 'vmThreads',
      alias: {
        "@common": path.resolve(import.meta.dirname, './src/components/common/'),
        "@hooks": path.resolve(import.meta.dirname, './src/hooks/'),
        "@utils": path.resolve(import.meta.dirname, './src/utils/')
      },
      exclude: [
        ...exclude,
        ...configDefaults.exclude
      ],
      coverage: {
        provider: 'v8',
        exclude: [
          ...exclude,
          ...coverageConfigDefaults.exclude
        ],
        reporter: ['text']
      },
      css: {
        include: [/.+/],
        modules: {
          classNameStrategy: 'non-scoped'
        }
      },
      bail: 1,
      silent: true
    }
  }
);