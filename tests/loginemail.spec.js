const { test, expect } = require('@playwright/test');

test('Email field visible', async ({ page }) => {

  await page.goto('https://www.pinterest.com/login/');

  await expect(
    page.locator('input[name="id"]')
  ).toBeVisible();

});