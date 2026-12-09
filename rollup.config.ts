import dts from 'rollup-plugin-dts'
import esbuild from 'rollup-plugin-esbuild'

import { readFileSync } from 'node:fs'

// Node 22 and later reject `import ... assert { type: 'json' }`, and TypeScript 5.1 can't parse the newer
// `with` form. npm runs the build from the package root, so read package.json from there.
const packageJson = JSON.parse(readFileSync('./package.json', 'utf8'))

const name = packageJson.main.replace(/\.js$/, '')

const bundle = config => ({
  ...config,
  input: 'src/index.ts',
  external: id => !/^[./]/.test(id),
})

export default [
  bundle({
    plugins: [esbuild()],
    output: [
      {
        file: `${name}.js`,
        format: 'cjs',
        sourcemap: true,
      },
      {
        file: `${name}.mjs`,
        format: 'es',
        sourcemap: true,
      },
    ],
  }),
  bundle({
    plugins: [dts()],
    output: {
      file: `${name}.d.ts`,
      format: 'es',
    },
  }),
]
