import { test, expect } from '@playwright/test';

const path=require('path');
const XLSX=require('xlsx');


// Pre processin from excel to json

const excelfile=path.join(__dirname,'../../Data/testData_Multilogin.xlsx');
const workbook=XLSX.readFile(excelfile);
const worksheet=workbook.Sheets[workbook.SheetNames[0]];
const testDatas=XLSX.utils.sheet_to_json(worksheet);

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