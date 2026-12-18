import storybook from 'eslint-plugin-storybook';
import reactPlugin from 'eslint-plugin-react';
import tseslint from 'typescript-eslint';
import eslint from '@eslint/js';
import globals from 'globals';

const baseConfig = [
  {
    files: ['**/*.ts', '**/*.tsx'],
    ignores: ['*/**/node_modules/**', '*/**/dist/*'],
    languageOptions: {
      parserOptions: {
        project: true,
        tsconfigRootDir: import.meta.dirname,
      },
      globals: globals.browser
    },
    plugins: {
      react: reactPlugin,
    },
    settings: {
      react: {
        version: "detect"
      }
    },
    rules: {
      ...reactPlugin.configs.recommended.rules,
      ...reactPlugin.configs['jsx-runtime'].rules,
    }
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  {
    rules: {
      "@typescript-eslint/consistent-type-definitions": [
        'error',
        'type'
      ],
      "@typescript-eslint/no-empty-function": 0
    }
  },
  ...storybook.configs["flat/recommended"]
];

export default baseConfig;