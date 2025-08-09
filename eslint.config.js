import globals from 'globals';
import js from '@eslint/js';
import googleConfig from 'eslint-config-google';

export default [
  js.configs.recommended,
  {
    files: ['**/*.js'],
    ...googleConfig,
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },
    rules: {
      'max-len': ['error', { code: 100 }],
      'indent': ['error', 2],
      'require-jsdoc': 'off',
      'no-unused-vars': ['error', { 'argsIgnorePattern': '^_' }],
    },
    ignores: [
      'node_modules/**', 
      'coverage/**', 
      'dist/**',
      '.git/**'
    ],
  },
];
