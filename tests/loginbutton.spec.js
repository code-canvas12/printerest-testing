const { test, expect } = require('@playwright/test');

test('Login button visible', async ({ page }) => {

  await page.goto('https://www.pinterest.com/login/');

  await expect(
    page.locator('button[type="submit"]')
  ).toBeVisible();

});