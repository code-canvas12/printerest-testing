const { test, expect } = require('@playwright/test');

test('Password field visible', async ({ page }) => {

  await page.goto('https://www.pinterest.com/login/');

  await expect(
    page.locator('input[name="password"]')
  ).toBeVisible();

});