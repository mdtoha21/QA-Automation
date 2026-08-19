import { expect } from '@playwright/test';

export class CartPage {
  // constructor runs automatically when you do: new CartPage(page)
  // checkoutButton: the "Checkout" button on the cart page
  constructor(page) {
    this.page = page;
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  // checks that a piece of text is visible on the cart page
  // productName: any string you want to verify is visible e.g. 'Sauce Labs Backpack'
  async verifyProductVisible(productName) {
    await expect(this.page.getByText(productName)).toBeVisible();
  }

  // clicks the "Checkout" button and verifies we land on the checkout info page
  async checkout() {
    await this.checkoutButton.click();
    await expect(this.page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  }
}
