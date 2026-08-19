import { expect } from '@playwright/test';

export class CheckoutOverviewPage {
  // constructor runs automatically when you do: new CheckoutOverviewPage(page)
  // finishButton: the "Finish" button that completes the order
  constructor(page) {
    this.page = page;
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  // checks that a piece of text is visible on the checkout overview page
  // productName: any string you want to verify e.g. 'Sauce Labs Backpack'
  async verifyProductVisible(productName) {
    await expect(this.page.getByText(productName)).toBeVisible();
  }

  // clicks the "Finish" button and verifies we land on the order confirmation page
  async finish() {
    await this.finishButton.click();
    await expect(this.page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
  }
}
