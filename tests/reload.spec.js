const { test, expect } = require('@playwright/test');

test('Page reload test', async ({ page }) => {

  await page.goto('https://www.pinterest.com/');

  await page.reload();

  await expect(page.locator('body')).toBeVisible();

});