const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const [feature, browser, ...extra] = process.argv.slice(2);
if (!['FR-04', 'FR-10', 'FR-15'].includes(feature)
  || !['chromium', 'firefox', 'webkit'].includes(browser) || extra.length) {
  console.error('Usage: npm.cmd run test:feature -- <FR-04|FR-10|FR-15> <chromium|firefox|webkit>');
  process.exit(2);
}
const root = path.resolve(__dirname, '..');
const featureDir = path.join(root, 'tests', feature);
function hasSpecs(directory) {
  return fs.existsSync(directory) && fs.readdirSync(directory, { withFileTypes: true })
    .some((entry) => entry.isDirectory()
      ? hasSpecs(path.join(directory, entry.name))
      : entry.name.endsWith('.spec.js'));
}
if (!hasSpecs(featureDir)) {
  console.error(`No business tests implemented under tests/${feature}/. Nothing executed; no report generated.`);
  process.exit(2);
}
const env = { ...process.env, HW04_FEATURE: feature, HW04_BROWSER: browser };
delete env._HW04_RUN_CONTEXT;
// Preserve this helper's report location and identity even if the shell has overrides.
delete env.PLAYWRIGHT_HTML_OUTPUT_DIR;
delete env.PLAYWRIGHT_HTML_TITLE;
// Use the installed CLI without invoking a shell or downloading via npx.
const result = spawnSync(process.execPath, [
  require.resolve('@playwright/test/cli'), 'test', `--project=${browser}`,
], { cwd: root, env, stdio: 'inherit' });
if (result.error) console.error(result.error.message);
process.exit(result.status ?? 1);
