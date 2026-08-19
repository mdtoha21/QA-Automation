import { expect } from '@playwright/test';

export class CheckoutInfoPage {
  // constructor runs automatically when you do: new CheckoutInfoPage(page)
  // sets up locators for the first name, last name, and postal code fields
  constructor(page) {
    this.page = page;
    this.firstNameInput = page.locator('#first-name');
    this.lastNameInput = page.locator('#last-name');
    this.postalCodeInput = page.locator('#postal-code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
  }

  // fills in the checkout information form, clicks Continue, and verifies we land on the overview page
  // firstName: string e.g. 'John'
  // lastName: string e.g. 'Doe'
  // postalCode: string e.g. '10461'
  async fillInfo(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
    await expect(this.page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
  }
}
