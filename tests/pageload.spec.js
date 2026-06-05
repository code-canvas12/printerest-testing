const { test, expect } = require('@playwright/test');

test('Page load state test', async ({ page }) => {

  await page.goto('https://www.pinterest.com/');

  await page.waitForLoadState('domcontentloaded');

  await expect(page.locator('body')).toBeVisible();

});