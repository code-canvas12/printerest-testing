const { test, expect } = require('@playwright/test');

test('Signup button visible', async ({ page }) => {

  await page.goto('https://www.pinterest.com/');

await expect(
  page.getByText('Sign up').first()
).toBeVisible();

});