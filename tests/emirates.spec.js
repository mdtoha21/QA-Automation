const { test, expect } = require('@playwright/test');

test('Emirates homepage loads and shows search option', async ({ page }) => {
  await page.goto('https://www.emirates.com/us/english/');

  // Check homepage title
  await expect(page).toHaveTitle(/Emirates/);

  // Check the Emirates logo/text appears
  await expect(page.getByText('Emirates').first()).toBeVisible();

  // Check that the page has a Search button/text somewhere
  await expect(page.getByText(/Search/i).first()).toBeVisible();
});