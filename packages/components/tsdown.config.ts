import { defineConfig } from 'tsdown'
import pluginBabel from '@rollup/plugin-babel'

export default defineConfig({
    entry: [
        './src/**/*.ts',
        './src/**/*.tsx',
        './src/*.tsx',
    ],
    dts: true,
    unbundle: true,
    plugins: [
        pluginBabel({
            babelHelpers: 'bundled',
            parserOpts: {
                sourceType: 'module',
                plugins: ['jsx', 'typescript'],
            },
            plugins: [],
            extensions: ['.js', '.jsx', '.ts', '.tsx'],
        }),
    ],

})