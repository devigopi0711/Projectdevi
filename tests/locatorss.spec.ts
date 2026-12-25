

import {test,chromium} from '@playwright/test'

test('browser',async({page})=>{
    
    //await page.goto("https://adactinhotelapp.com/");
    //await page.locator("#username").fill("devi")
    //await page.locator(".login_input").nth(1).fill("15155")
    //await page.locator(".login_button").click()
    //await page.locator('input[type='submit"]').click()=>tagname[attribute name=value]
    //await page.locator("//a[text()='Forgot Password?']").click();=>forget password
//})

//locators=>cssselector,xpath,inbuilt locators
//first()->target the first element
//last()->target the last element
//nth()->target the any element based on index

await page.goto("https://demo.automationtesting.in/Register.html");
await page.locator("(//input[@type='text'])[1]").fill("tamil");
//await page.locator(" //input[contains(@placeholder,'L')]").fill("selvi");=>placeholder existing text in the text box eg:firstname,lastname
await page.waitForTimeout(5000);
})