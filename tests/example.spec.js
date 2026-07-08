const { test, expect } = require('@playwright/test');

test('basic page title test', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await expect(page).toHaveTitle(/Playwright/);
});
