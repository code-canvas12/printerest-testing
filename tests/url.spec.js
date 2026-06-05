const { test, expect } = require('@playwright/test');

test('URL validation', async ({ page }) => {

  await page.goto('https://www.pinterest.com/');

  await expect(page).toHaveURL(/pinterest/);

});