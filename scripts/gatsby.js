// Cross-platform wrapper for `gatsby <command>` (Windows and Linux CI).
// Gatsby 2 uses webpack 4, which needs the legacy OpenSSL provider on Node 17+.
// Usage: node scripts/gatsby.js build | develop [extra gatsby args]
const { spawnSync } = require('child_process')

const nodeOptions = [process.env.NODE_OPTIONS, '--openssl-legacy-provider']
  .filter(Boolean)
  .join(' ')

const result = spawnSync('gatsby', process.argv.slice(2), {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, NODE_OPTIONS: nodeOptions },
})

process.exit(result.status === null ? 1 : result.status)
