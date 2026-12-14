const { spawnSync } = require('node:child_process');
const { existsSync, mkdirSync } = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
process.chdir(root);
mkdirSync('verification', { recursive: true });
const checks = process.argv.includes('--quick')
  ? ['verify-project-integration.cjs', 'verify.cjs']
  : ['verify-project-integration.cjs', 'verify-readability-motion.cjs', 'verify-visual-interactions.cjs',
    'verify-ui-details.cjs', 'review-ui-stress.cjs', 'verify.cjs', 'verify-extension.cjs',
    'verify-audit.cjs', 'verify-admin.cjs', 'verify-admin-extra.cjs'];

if (!process.env.CHROME_PATH && process.platform === 'win32') {
  const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (existsSync(chrome)) process.env.CHROME_PATH = chrome;
}
for (const check of checks) {
  console.log(`\nChecking ${check}`);
  const result = spawnSync(process.execPath, [path.join('scripts', check)], { stdio: 'inherit', env: process.env });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status || 1);
}
console.log(`\nPASS: ${checks.length} UI verification suites.`);
