import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutInfoPage } from '../pages/CheckoutInfoPage.js';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage.js';
import { OrderConfirmationPage } from '../pages/OrderConfirmationPage.js';

// base.extend() adds our custom page objects to Playwright's built-in fixtures
// this means any test can receive them as parameters automatically
// e.g. test('my test', async ({ loginPage, inventoryPage }) => { ... })
// Playwright creates each page object before the test and cleans up after
export const test = base.extend({

  // injects a LoginPage instance into the test
  // use() hands the object to the test, then waits for the test to finish
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // injects an InventoryPage instance into the test
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  // injects a CartPage instance into the test
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  // injects a CheckoutInfoPage instance into the test
  checkoutInfoPage: async ({ page }, use) => {
    await use(new CheckoutInfoPage(page));
  },

  // injects a CheckoutOverviewPage instance into the test
  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },

  // injects an OrderConfirmationPage instance into the test
  orderConfirmationPage: async ({ page }, use) => {
    await use(new OrderConfirmationPage(page));
  },
});

// re-export expect so tests only need to import from this file
export { expect } from '@playwright/test';
