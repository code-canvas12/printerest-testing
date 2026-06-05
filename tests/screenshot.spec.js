const { test, expect } = require('@playwright/test');

test('Screenshot capture', async ({ page }) => {

  await page.goto('https://www.pinterest.com/');

  await page.screenshot({
    path: 'screenshots/home.png'
  });

  await expect(page.locator('body')).toBeVisible();

});