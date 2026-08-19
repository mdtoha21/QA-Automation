import { expect } from '@playwright/test';

export class InventoryPage {
  // constructor runs automatically when you do: new InventoryPage(page)
  // cartBadge: the number bubble on the cart icon (top right) e.g. "2"
  // cartLink: the cart icon itself (top right) that takes you to the cart page
  constructor(page) {
    this.page = page;
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  // clicks the "Add to cart" button for a specific product
  // productId: the product slug used in the button's id attribute
  // e.g. 'sauce-labs-backpack' targets the button with id="add-to-cart-sauce-labs-backpack"
  async addToCart(productId) {
    await this.page.locator(`#add-to-cart-${productId}`).click();
  }

  // clicks the "Remove" button for a specific product
  // productId: the product slug used in the button's id attribute
  // e.g. 'sauce-labs-bike-light' targets the button with id="remove-sauce-labs-bike-light"
  async removeFromCart(productId) {
    await this.page.locator(`#remove-${productId}`).click();
  }

  // clicks the cart icon (top right) and verifies we land on the cart page
  async goToCart() {
    await this.cartLink.click();
    await expect(this.page).toHaveURL('https://www.saucedemo.com/cart.html');
  }

  // checks that a piece of text is visible on the inventory page
  // productName: any string you want to verify is visible on the page
  // e.g. 'Sauce Labs Backpack' or a product description
  async verifyProductVisible(productName) {
    await expect(this.page.getByText(productName)).toBeVisible();
  }

  // checks that the cart badge shows the expected number of items
  // count: a string of the expected number e.g. '1', '2', '3'
  // example: after adding 2 products, call verifyCartCount('2')
  async verifyCartCount(count) {
    await expect(this.cartBadge).toHaveText(count);
  }

  // checks that the cart badge (the number bubble) is NOT visible
  // used after completing an order to confirm the cart is empty
  async verifyCartBadgeNotVisible() {
    await expect(this.cartBadge).not.toBeVisible();
  }
}
