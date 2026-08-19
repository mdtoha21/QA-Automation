import { test, expect } from '@playwright/test';

const testDatas=JSON.parse(JSON.stringify(require("../../Data/testdata_sauce_demo.json")));

test.describe('Multi Login', ()=>{

    for(const testData of testDatas){
        test(`Login for ${testData.userName}`,async({page})=>{
            await page.goto('https://www.saucedemo.com/');
            await page.getByRole('textbox',{name:'Username'}).fill(testData.userName);
            await page.getByRole('textbox',{name:'Password'}).fill(testData.password);
            await page.locator('#login-button').click();

            if(testData.testStatus =='pass'){
                await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

            }
            else{
                await expect(page.locator('.error-message-container')).toBeVisible();

            }

        });
    }

});
