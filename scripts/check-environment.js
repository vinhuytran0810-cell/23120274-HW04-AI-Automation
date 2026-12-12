// Environment check only: no feature mutations/cases or business HTML reports.
const { chromium, firefox, webkit, request } = require('@playwright/test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

async function main() {
  const startedAt = new Date().toISOString();
  const runId = `${startedAt.replace(/[:.]/g, '-')}-${randomUUID()}`;
  const directory = path.resolve(__dirname, '../tmp/setup', runId);
  await fs.mkdir(directory, { recursive: true });
  const results = {
    purpose: 'Phase 03 environment verification; not business test cases or assignment reports',
    startedAt,
    playwrightVersion: require('@playwright/test/package.json').version,
    services: [],
    browsers: [],
  };
  const api = await request.newContext({ timeout: 15_000 });
  try {
    for (const url of [
      'http://localhost:3000/api/products',
      'http://localhost:5173/',
      'http://localhost:5174/',
    ]) {
      const response = await api.get(url);
      results.services.push({ url, status: response.status() });
      assert.equal(response.status(), 200, url);
    }
    for (const [name, browserType] of Object.entries({ chromium, firefox, webkit })) {
      const entry = { name, startedAt: new Date().toISOString() };
      results.browsers.push(entry);
      let instance;
      try {
        instance = await browserType.launch({ headless: true });
        entry.version = instance.version();
        const context = await instance.newContext();
        const page = await context.newPage();
        // Only launch/access/login readiness is checked. No FR-04/10/15 actions.
        const webResponse = await page.goto('http://localhost:5173/login', { waitUntil: 'domcontentloaded' });
        assert.equal(webResponse.status(), 200);
        // This setup-only fallback uses the two inputs in the source login form's
        // email/password order: its labels are not associated with the inputs.
        await page.locator('input').nth(0).fill('test@eshop.com');
        await page.locator('input').nth(1).fill('Test1234!');
        const [login] = await Promise.all([
          page.waitForResponse((response) => response.url().endsWith('/api/login')
            && response.request().method() === 'POST'),
          page.getByRole('button', { name: 'Sign In', exact: true }).click(),
        ]);
        assert.equal(login.status(), 200);
        const user = await login.json();
        assert.equal(user.user.role, 'user');
        // Never write tokens, passwords, storage state, or full login bodies to evidence.
        await page.waitForURL('http://localhost:5173/');
        await page.locator('a[href="/profile"]').waitFor({ state: 'visible' });
        entry.userLogin = { email: 'test@eshop.com', role: user.user.role, status: login.status(), url: page.url() };
        const adminResponse = await page.goto('http://localhost:5174/', { waitUntil: 'domcontentloaded' });
        assert.equal(adminResponse.status(), 200);
        await page.getByPlaceholder('Email', { exact: true }).fill('admin@eshop.com');
        await page.getByPlaceholder('Password', { exact: true }).fill('Admin123!');
        const [adminLogin] = await Promise.all([
          page.waitForResponse((response) => response.url().endsWith('/api/login')
            && response.request().method() === 'POST'),
          page.getByRole('button', { name: 'Login', exact: true }).click(),
        ]);
        assert.equal(adminLogin.status(), 200);
        const admin = await adminLogin.json();
        assert.equal(admin.user.role, 'admin');
        await page.getByRole('heading', { name: 'EShop Admin', exact: true }).waitFor({ state: 'visible' });
        entry.adminLogin = { email: 'admin@eshop.com', role: admin.user.role, status: adminLogin.status(), url: page.url() };
        entry.status = 'passed';
        await context.close();
      } catch (error) {
        entry.status = 'failed';
        entry.error = error.message;
      } finally {
        if (instance) await instance.close();
        entry.endedAt = new Date().toISOString();
      }
    }
  } catch (error) {
    results.error = error.message;
  } finally {
    await api.dispose();
    results.endedAt = new Date().toISOString();
    const resultFile = path.join(directory, 'environment.json');
    await fs.writeFile(resultFile, JSON.stringify(results, null, 2) + '\n');
    console.log(JSON.stringify(results, null, 2));
    console.log(`Local verification log: ${resultFile}`);
  }
  if (results.error || results.browsers.length !== 3
    || results.browsers.some((entry) => entry.status !== 'passed')) process.exitCode = 1;
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
