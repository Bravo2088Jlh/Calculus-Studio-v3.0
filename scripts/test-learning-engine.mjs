import { buildSync } from 'esbuild'
import { createRequire } from 'node:module'

const result = buildSync({
  entryPoints: ['tests/learning-engine.test.ts'],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  write: false,
  minifyIdentifiers: true,
  tsconfig: 'tsconfig.app.json',
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'silent',
})
new Function('require', result.outputFiles[0].text)(createRequire(import.meta.url))
