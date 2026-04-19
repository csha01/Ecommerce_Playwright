module.exports = {
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    project: './tsconfig.json'
  },
  plugins: ['@typescript-eslint', 'playwright'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'prettier'
  ],
  rules: {
    'no-console': 'warn',
    'no-debugger': 'warn',
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    'playwright/no-page-pause': 'error',
    'playwright/no-wait-for-selector': 'error',
    'playwright/prefer-lowercase-title': 'warn',
    'playwright/prefer-to-be': 'warn'
  },
  overrides: [
    {
      files: ['**/*.spec.ts'],
      rules: {
        'playwright/no-page-pause': 'off'
      }
    }
  ],
  env: {
    node: true,
    es2022: true
  }
};
