// @ts-check
import { test, expect } from '@playwright/test';

test('Indigo', async ({ page }) => {
  await page.goto('https://www.goindigo.in/');
 
  await page.getByRole('radio',{name:'roundTrip'}).click();

});

test('BestBuy', async ({ page }) => {
  await page.goto('https://www.bestbuy.com/');
 
  await page.getByRole('button',{name:'Shop'}).click();
  const options=page.locator('[data-testid="menu-level-container"]');
 await options.getByRole('button',{name:'Shop by Brand'}).click();

});


