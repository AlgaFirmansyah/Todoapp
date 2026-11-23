
import globals from 'globals';
import pluginJs from '@eslint/js';
import daStyle from 'eslint-config-dicodingacademy';

export default [
  // Konfigurasi JavaScript standar
  pluginJs.configs.recommended,

  // Aturan coding style Dicoding Academy
  daStyle,

  // Pengaturan file JavaScript
  {
    files: ['**/*.js'],
    languageOptions: {
      sourceType: 'module',
      globals: globals.node,
    },
  },

  // Mengabaikan parameter fungsi yang diawali underscore
  {
    rules: {
      'no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
        },
      ],
    },
  },
];
