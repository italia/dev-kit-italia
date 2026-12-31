import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';

import commonjs from '@rollup/plugin-commonjs';

import { litScss } from 'rollup-plugin-scss-lit';

/**
 * @type {import('rollup').RollupOptions}
 */
export default {
  input: ['src/index.ts', 'src/it-progress.ts'],
  output: {
    dir: 'dist',
    sourcemap: true,
    entryFileNames: 'src/[name].js',
    chunkFileNames: 'src/[name]-[hash].js',
  },
  plugins: [
    resolve(),
    commonjs({}),
    typescript({
      tsconfig: './tsconfig.build.json',
      module: 'NodeNext',
    }),
    litScss({
      minify: process.env.NODE_ENV === 'production',
      options: {
        loadPaths: ['node_modules'],
      },
    }),
  ],
  external: [/^lit(\/|$)/, /^@italia\//],
};
