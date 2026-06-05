const { test, expect } = require('@playwright/test');

test('Responsive mobile view', async ({ page }) => {

  await page.setViewportSize({
    width: 375,
    height: 667
  });

  await page.goto('https://www.pinterest.com/');

  await expect(page.locator('body')).toBeVisible();

});