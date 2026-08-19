import { test, expect } from '../fixtures/index.js';

const BACKPACK_DESC = 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.';
const BIKE_LIGHT_DESC = "A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.";

test('sauce_demo POM test', async ({
  page,
  loginPage,
  inventoryPage,
  cartPage,
  checkoutInfoPage,
  checkoutOverviewPage,
  orderConfirmationPage,
}) => {

  // Login
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // Verify both product details on inventory page
  await inventoryPage.verifyProductVisible('Sauce Labs Backpack');
  await inventoryPage.verifyProductVisible(BACKPACK_DESC);
  await inventoryPage.verifyProductVisible('Sauce Labs Bike Light');
  await inventoryPage.verifyProductVisible(BIKE_LIGHT_DESC);

  // Add both products to cart and verify count is 2
  await inventoryPage.addToCart('sauce-labs-backpack');
  await inventoryPage.addToCart('sauce-labs-bike-light');
  await expect(inventoryPage.cartBadge).toHaveText('2');

  // Remove Bike Light and verify count is 1
  await inventoryPage.removeFromCart('sauce-labs-bike-light');
  await expect(inventoryPage.cartBadge).toHaveText('1');

  // Go to cart and verify product details
  await inventoryPage.goToCart();
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  await cartPage.verifyProductVisible('Sauce Labs Backpack');
  await cartPage.verifyProductVisible(BACKPACK_DESC);

  // Checkout and fill info
  await cartPage.checkout();
  await checkoutInfoPage.fillInfo('John', 'Doe', '10461');

  // Verify checkout overview page product details
  await checkoutOverviewPage.verifyProductVisible('Sauce Labs Backpack');
  await checkoutOverviewPage.verifyProductVisible(BACKPACK_DESC);

  // Finish order and verify confirmation
  await checkoutOverviewPage.finish();
  await orderConfirmationPage.verifyOrderComplete();

  // Back home and verify no cart count
  await orderConfirmationPage.backHome();
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await inventoryPage.verifyCartBadgeNotVisible();
});
