import path from 'node:path';
import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: [
      { find: '@', replacement: path.resolve(import.meta.dirname, 'src') },
      {
        find: new RegExp('^[\\s\\S]*?(?:^monaco-editor(/.*)?$)[\\s\\S]*$'),
        replacement: path.resolve(
          import.meta.dirname,
          'node_modules/monaco-editor/esm/vs/editor/editor.api.js',
        ),
      },
    ],
  },
  test: {
    environment: 'node',
    globals: true,
    // Defaulting to Vitest worker pool; if you hit CI OOMs, set maxWorkers here.
    coverage: {
      provider: 'v8',
      reporter: ['json-summary', 'text', 'html', 'lcov'],
    },
    include: ['**/__tests__/**/*.?([mc])[jt]s?(x)', '**/?(*.)+(spec|test).?([mc])[jt]s?(x)'],
    exclude: [...configDefaults.exclude, '**/?claude/**', '**/dist/**'],
  },
});
