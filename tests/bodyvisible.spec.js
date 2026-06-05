const { test, expect } = require('@playwright/test');

test('Body visible test', async ({ page }) => {

  await page.goto('https://www.pinterest.com/');

  await expect(page.locator('body')).toBeVisible();
  

});