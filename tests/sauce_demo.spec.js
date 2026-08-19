import { test, expect } from '../fixtures/index.js';

const BACKPACK_DESC = 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.';

// ─── POM version ───────────────────────────────────────────────────────────────

test.only('sauce demo test POM', async ({
  page,
  loginPage,
  inventoryPage,
  cartPage,
  checkoutInfoPage,
  checkoutOverviewPage,
  orderConfirmationPage,
}) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce'); // URL assertion lives inside LoginPage.login()

  await inventoryPage.verifyProductVisible('Sauce Labs Backpack');
  await inventoryPage.verifyProductVisible(BACKPACK_DESC);
  await inventoryPage.verifyProductVisible('Sauce Labs Bike Light');

  await inventoryPage.addToCart('sauce-labs-backpack');
  await inventoryPage.addToCart('sauce-labs-bike-light');
  await inventoryPage.verifyCartCount('2');

  await inventoryPage.removeFromCart('sauce-labs-bike-light');
  await inventoryPage.verifyCartCount('1');

  await inventoryPage.goToCart(); // URL assertion lives inside InventoryPage.goToCart()
  await cartPage.verifyProductVisible('Sauce Labs Backpack');
  await cartPage.verifyProductVisible(BACKPACK_DESC);

  await cartPage.checkout(); // URL assertion lives inside CartPage.checkout()

  await checkoutInfoPage.fillInfo('abc', 'xyz', '10461'); // URL assertion lives inside CheckoutInfoPage.fillInfo()

  await checkoutOverviewPage.verifyProductVisible('Sauce Labs Backpack');
  await checkoutOverviewPage.verifyProductVisible(BACKPACK_DESC);
  await checkoutOverviewPage.finish(); // URL assertion lives inside CheckoutOverviewPage.finish()

  await orderConfirmationPage.verifyOrderComplete();
  await orderConfirmationPage.backHome(); // URL assertion lives inside OrderConfirmationPage.backHome()

  await inventoryPage.verifyCartBadgeNotVisible();



  


});

// ─── Non-POM version (original) ────────────────────────────────────────────────

test('sauce_demo test', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');
  await page.getByRole('textbox',{name:'Username'}).fill('standard_user');
  await page.getByRole('textbox',{name:'Password'}).fill('secret_sauce');

  await page.getByRole('button',{name:'Login'}).click();
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

  await expect(page.getByText(BACKPACK_DESC)).toBeVisible();
  await page.locator('#add-to-cart-sauce-labs-backpack').click();
  await page.locator('#add-to-cart-sauce-labs-bike-light').click();
  const cart = page.locator('[data-test="shopping-cart-badge"]');
  await expect(cart).toHaveText('2');
  await page.locator('#remove-sauce-labs-bike-light').click();
  await expect(cart).toHaveText('1');
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
  await expect(page.getByText(BACKPACK_DESC)).toBeVisible();
  await page.getByRole('button',{name:'Checkout'}).click();
  await page.locator('#first-name').fill('abc');
  await page.locator('#last-name').fill('xyz');
  await page.locator('#postal-code').fill('10461');
  await page.getByRole('button',{name:'Continue'}).click();
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
  await expect(page.getByText(BACKPACK_DESC)).toBeVisible();
  await page.getByRole('button',{name:'Finish'}).click();
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
  await page.getByRole('button',{name:'Back Home'}).click();
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await expect(page.locator('[data-test="shopping-cart-badge"]')).not.toBeVisible();
});
