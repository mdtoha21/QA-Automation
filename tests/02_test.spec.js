
import { test, expect } from '@playwright/test';

test('using user first locator invalid case', async ({ page }) => {
  // YOUR CODE HERE
  await page.goto('https://qa.taltektc.com');
  await page.getByRole('textbox',{name: 'Email address or Student ID'}).fill('tempdata');
  await page.getByRole('textbox',{name:'Password'}).fill('tempdata');
  await page.getByRole('button',{name:'Log In'}).click();
  await expect(page.getByText('Invalid Student ID')).toBeVisible();


});


test('using css locator invalid case', async ({ page }) => {

  await page.goto('https://qa.taltektc.com');
  await page.locator('[type="text"]').fill('tempdata');
  await page.locator('[name="password"]').fill('tempdata');
  await page.locator('.my-login').click();
  await expect(page.locator('//p[@id="error-msg"]')).toBeVisible();
});



test('using user first locator valid case', async ({ page }) => {
  
  await page.goto('https://qa.taltektc.com');
  await page.getByRole('textbox',{name: 'Email address or Student ID'}).fill('test1212@gmail.com');
  await page.getByRole('textbox',{name:'Password'}).fill('test1212');
  await page.getByRole('button',{name:'Log In'}).click();
  await expect(page).toHaveURL('https://qa.taltektc.com/home.html');
  await page.getByRole('link',{name:'Drop down (current)'}).click();
  await expect(page).toHaveURL('https://qa.taltektc.com/drop-down.html');
  await page.getByRole('combobox',{name:'Choose a car:'}).selectOption('Audi');
  await page.getByRole('combobox',{name:'Choose a car:'}).selectOption('BMW');
  

});

test('using css locator valid case', async ({ page }) => {
  
  await page.goto('https://qa.taltektc.com');
  await page.locator('[type="text"]').fill('test1212@gmail.com');
  await page.locator('[name="password"]').fill('test1212');
  await page.locator('.my-login').click();
  await expect(page).toHaveURL('https://qa.taltektc.com/home.html');
  await page.locator('[href="drop-down.html"]').click();
  await expect(page).toHaveURL('https://qa.taltektc.com/drop-down.html');
  await page.locator('#cars').selectOption('Audi');
  //await page.pause();
});

test('using xpath valid case', async ({ page }) => {
  
  await page.goto('https://qa.taltektc.com');
  await page.locator('//input[@name="email"]').fill('test1212@gmail.com');
  await page.locator('//input[@name="password"]').fill('test1212');
  await page.locator('//input[@class="my-login"]').click();
  await expect(page).toHaveURL('https://qa.taltektc.com/home.html');
  await page.locator('//a[@href="drop-down.html"]').click();
  await expect(page).toHaveURL('https://qa.taltektc.com/drop-down.html');
  
  const options=page.locator('//select[@id="cars"]');
  await options.selectOption('BMW');






});

