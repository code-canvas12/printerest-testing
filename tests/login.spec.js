const { test, expect } = require('@playwright/test');

test('Login page opens', async ({ page }) => {

  await page.goto('https://www.pinterest.com/login/');

  await expect(page.locator('body')).toBeVisible();

});