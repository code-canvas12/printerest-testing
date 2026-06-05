const { test, expect } = require('@playwright/test');

test('Pinterest UI elements', async ({ page }) => {

  await page.goto('https://www.pinterest.com/');

  await expect(
    page.locator('text=Log in')
  ).toBeVisible();

  await expect(
    page.locator('text=Sign up')
  ).toBeVisible();

  await expect(
    page.locator('body')
  ).toBeVisible();

});