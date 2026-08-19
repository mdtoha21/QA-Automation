// ============================================================
// YOUR FIRST PLAYWRIGHT TEST
// ============================================================
// Site under test: https://www.saucedemo.com
// A practice site built specifically for QA automation training.
//
// Login credentials for this site:
//   username: standard_user
//   password: secret_sauce
//
// Run with: npx playwright test 01_first_test.spec.js
// Run with browser visible: npx playwright test 01_first_test.spec.js --headed
// ============================================================

import { test, expect } from '@playwright/test';

// ------------------------------------------------------------
// TEST 1 — Page loads correctly
// ------------------------------------------------------------
// Instructions:
//   1. Go to https://www.saucedemo.com
//   2. Assert that the page title is "Swag Labs"
//      Hint: use expect(page).toHaveTitle('Swag Labs')

test('homepage loads with correct title', async ({ page }) => {
  // YOUR CODE HERE
  await page.goto('https://www.saucedemo.com');
  await expect(page).toHaveTitle('Swag Labs');

});


// ------------------------------------------------------------
// TEST 2 — Login form is visible
// ------------------------------------------------------------
// Instructions:
//   1. Go to https://www.saucedemo.com
//   2. Assert that the username input is visible
//      Hint: the username input has id="user-name"
//      Hint: use expect(locator).toBeVisible()
//   3. Assert that the password input is visible
//      Hint: the password input has id="password"
//   4. Assert that the login button is visible
//      Hint: the login button has id="login-button"

test('login form elements are visible', async ({ page }) => {
  // YOUR CODE HERE

  await page.goto('https://www.saucedemo.com');
  await expect(page.locator('#user-name')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();
  await expect(page.locator('#login-button')).toBeVisible();


  

});


// ------------------------------------------------------------
// TEST 3 — Successful login
// ------------------------------------------------------------
// Instructions:
//   1. Go to https://www.saucedemo.com
//   2. Fill the username field (#user-name) with "standard_user"
//      Hint: use page.locator('#user-name').fill('...')
//   3. Fill the password field (#password) with "secret_sauce"
//   4. Click the login button (#login-button)
//      Hint: use page.locator('#login-button').click()
//   5. Assert the URL now contains "inventory.html"
//      Hint: use expect(page).toHaveURL(/inventory.html/)

test('user can log in with valid credentials', async ({ page }) => {
  // YOUR CODE HERE
  await page.goto('https://www.saucedemo.com');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();
  await expect(page).toHaveURL(/inventory.html/);



});


// ------------------------------------------------------------
// TEST 4 — Failed login shows error
// ------------------------------------------------------------
// Instructions:
//   1. Go to https://www.saucedemo.com
//   2. Fill username with "wrong_user"
//   3. Fill password with "wrong_password"
//   4. Click the login button
//   5. Assert that an error message is visible
//      Hint: the error message has the attribute [data-test="error"]
//      Hint: use expect(locator).toBeVisible()

test('invalid login shows an error message', async ({ page }) => {
  // YOUR CODE HERE

  await page.goto('https://www.saucedemo.com');
  await page.locator('#user-name').fill('sxx');
  await page.locator('#password').fill('sexx');
  await page.locator('#login-button').click();
  await expect(page.locator('[data-test="error"]')).toBeVisible();
  await page.pause();
});
