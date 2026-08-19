import { test, expect } from '@playwright/test';
const fs = require('fs');
const path = require('path');

const csvFile = path.join(__dirname, '../../Data/testData_MultiLogin.csv');
const csvData = fs.readFileSync(csvFile, 'utf-8').trim().split('\n');
const headers = csvData[0].split(',');

const testDatas = csvData.slice(1).map((row) => {
    const values = row.split(',');
    return headers.reduce((data, header, index) => {
        data[header.trim()] = values[index].trim();
        return data;
    }, {});
});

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