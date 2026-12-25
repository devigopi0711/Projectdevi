

//test-->scripts

//import {test,chromium } from '@playwright/test'

//test('Launch webpage',async()=>{

    //const browser=await chromium.launch()
    //const context=await browser.newContext()
    //const page=await context.newPage()
    //await page.goto("https://www.facebook.com")
    //await page.waitForTimeout(5000);
//})


//Other Way

import {test} from '@playwright/test'

test('Launch Webpage',async({page})=>{

    await page.goto('https://www.facebook.com')
    await page.waitForTimeout(5000)
    const title=await page.title()
    console.log(title);
    console.log(await page.url())
})