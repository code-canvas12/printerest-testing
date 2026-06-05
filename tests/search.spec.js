const { test, expect } = require('@playwright/test');

test('Search bar visible', async ({ page }) => {

  await page.goto('https://www.pinterest.com/');

  await page.waitForLoadState('networkidle');

  await expect(
    page.locator('input').first()
  ).toBeVisible();

});