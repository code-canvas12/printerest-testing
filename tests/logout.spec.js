const { test, expect } = require('@playwright/test');

test('Pinterest logout test', async ({ page }) => {

  // Login first
  await page.goto('https://www.pinterest.com/login/');

  await page.fill('input[name="id"]', 'test@gmail.com');

  await page.fill('input[name="password"]', '123456');

  await page.click('button[type="submit"]');

  await page.waitForTimeout(5000);

  // Profile click
  await page.click('[data-test-id="header-profile"]');

  // Logout button
  await page.click('text=Log out');

  await page.waitForTimeout(3000);

  // Verify logout
  await expect(page.locator('text=Log in')).toBeVisible();

});