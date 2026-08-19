import { expect } from '@playwright/test';

export class LoginPage {
  // constructor runs automatically when you do: new LoginPage(page)
  // it sets up all the locators once so we can reuse them in every method
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  // navigates the browser to the saucedemo login page
  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  // fills in the login form, clicks Login, and verifies we land on the inventory page
  // username: the username string e.g. 'standard_user'
  // password: the password string e.g. 'secret_sauce'
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
  }
}
