import { expect } from '@playwright/test';

export class OrderConfirmationPage {
  // constructor runs automatically when you do: new OrderConfirmationPage(page)
  // thankYouMessage: the "Thank you for your order!" text shown after finishing
  // backHomeButton: the "Back Home" button that returns to the inventory page
  constructor(page) {
    this.page = page;
    this.thankYouMessage = page.getByText('Thank you for your order!');
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
  }

  // checks that the "Thank you for your order!" message is visible
  async verifyOrderComplete() {
    await expect(this.thankYouMessage).toBeVisible();
  }

  // clicks the "Back Home" button and verifies we land back on the inventory page
  async backHome() {
    await this.backHomeButton.click();
    await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
  }
}
