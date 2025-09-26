module.exports = {
  printWidth: 80,
  tabWidth: 2,
  semi: true,
  singleQuote: true,
  useTabs: false,
  endOfLine: 'auto',
  trailingComma: 'es5',
  arrowParens: 'always',
  bracketSpacing: true,
  htmlWhitespaceSensitivity: 'css',
  bracketSameLine: true,
  jsxSingleQuote: false,
  proseWrap: 'preserve',
  quoteProps: 'as-needed',
  vueIndentScriptAndStyle: true,
  requirePragma: false,

  overrides: [
    {
      files: ['*.json', '.eslintrc'],
      options: { tabWidth: 2, trailingComma: 'none' },
    },
  ],
};
