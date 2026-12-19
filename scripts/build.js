// Cross-platform `gatsby build` (works on Windows and Linux CI).
// Gatsby 2 uses webpack 4, which needs the legacy OpenSSL provider on Node 17+.
const { spawnSync } = require('child_process')

const nodeOptions = [process.env.NODE_OPTIONS, '--openssl-legacy-provider']
  .filter(Boolean)
  .join(' ')

const result = spawnSync('gatsby', ['build', ...process.argv.slice(2)], {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, NODE_OPTIONS: nodeOptions },
})

process.exit(result.status === null ? 1 : result.status)
