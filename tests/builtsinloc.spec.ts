


//getByRole()
//getByPlaceholder()
//getByLabel()
//getByText()
//getByAltText()=>image tage
//getByTestId()=>any tag name should have data-testid='value'
//getByTitle()=>title name inside the any tag

//test-scripts

import{test} from '@playwright/test'

test('Launch webpage',async({page})=>{
    //const browser=await chromium.launch()
    //const context=await browser.newContext()
    //const page=await context.newPage()
    //const page=await browser.newPage()
    await page.goto("https://demo.automationtesting.in/Register.html")
    await page.getByPlaceholder("First Name").fill("devi")
    await page.getByRole('textbox',{name:'Last Name',exact:true}).fill("sri");
    await page.getByRole('textbox').nth(2).fill("chennai");
    await page.getByLabel('Male',{exact:true}).check();//only check() is for radio button other than that click will be used
    await page.getByText('WebTable',{exact:true}).click();
    await page.waitForTimeout(5000);

})