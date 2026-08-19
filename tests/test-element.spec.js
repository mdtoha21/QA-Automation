import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://qa.taltektc.com');
  await page.getByRole('textbox',{name: 'Email address or Student ID'}).fill('test1212@gmail.com');
  await page.getByRole('textbox',{name:'Password'}).fill('test1212');
  await page.getByRole('button',{name:'Log In'}).click();


});


test('Modal Testing', async ({ page }) => {

  await page.locator('//a[@href="alert.html"]').click();
  await page.getByRole('button',{name: 'Try it'}).click();
  await page.getByRole('button',{name:'Open Large Modal'}).click();
  await page.getByRole('dialog',{name:'Large Modal'}).getByText('Close').click();

});
test('iframe', async ({ page }) => {
  
  await page.locator('//a[@href="iframe.html"]').click();
  const talentiframe=page.locator('//iframe[@title="TALENT TEK"]').contentFrame();
  await talentiframe.getByRole('button',{name:'Play Video'}).click();
  await page.waitForTimeout(4000);
  await talentiframe.getByRole('button',{name:'Pause Video'}).click();

 
});

test('drag and drop', async ({ page }) => {
  
  await page.locator('//a[@href="drag-drop.html"]').click();
  const drag_element=page.locator('#drag1');
  const target_location=page.locator('#div2');
  await drag_element.dragTo(target_location);
  await expect(target_location.locator('#drag1')).toBeVisible();
 
});

test('slider', async ({ page }) => {
  
  await page.locator('//a[@href="slider.html"]').click();
  await page.getByRole('slider').first().fill('70');
  await page.locator('#myRange').fill('100');


});

test('switching to a new tab', async ({ page }) => {

  await page.locator('//a[@href="switching-windows.html"]').click();

  const page1Promise=page.waitForEvent('popup');

  await page.getByRole('button',{name:'New Tab'}).click();

  const page1=await page1Promise;

  await expect(page1.getByRole('heading',{name:'This is a new tab'})).toBeVisible();

  await page1.close();


});


test('switching windows', async ({ page }) => {

  await page.locator('//a[@href="switching-windows.html"]').click();

  const page1Promise=page.waitForEvent('popup');

  await page.getByRole('button',{name:'New Window'}).click();

  const page1=await page1Promise;

  await page1.locator('body').click();
  await page1.close();


});


test('right click', async ({ page }) => {

  await page.locator('//a[@href="right-click-action.html"]').click();

  await page.getByRole('button',{name:'Right click me'}).click({button:'right'});
  await page.locator('li.share').click();



});
