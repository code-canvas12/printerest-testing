const { test, expect } = require('@playwright/test');

test('Navigation to login page', async ({ page }) => {

  await page.goto('https://www.pinterest.com/');

  await page.goto('https://www.pinterest.com/login/');

  await expect(page).toHaveURL(/login/);

});