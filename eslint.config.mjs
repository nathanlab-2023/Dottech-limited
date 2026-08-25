import js from '@eslint/js';

export default [
  {
    ignores: ['node_modules/**', '.next/**', 'dist/**', 'build/**', 'coverage/**'],
  },
  js.configs.recommended,
];
