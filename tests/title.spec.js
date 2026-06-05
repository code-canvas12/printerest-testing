const { test, expect } = require('@playwright/test');

test('Page title test', async ({ page }) => {

  await page.goto('https://www.pinterest.com/');

  await expect(page).toHaveTitle(/Pinterest/);

});