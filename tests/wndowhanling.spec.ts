

import test from '@playwright/test'

test("Windows Handling",async({page,context})=>{

    //Single Tab
    //==========

    await page.goto("https://www.amazon.in/")

    // await page.getByRole("searchbox",{name:"Search Amazon.in",exact:true}).fill("iphone 17 pro")

    // await page.keyboard.press("Enter")

    // const [child]=await Promise.all([context.waitForEvent('page'),page.locator("//h2[contains(@aria-label,'Cosmic Orange')]//ancestor::a").first().click()])

    // await child.getByRole("button",{name:'Add to cart',exact:true}).click()

    // await child.bringToFront()//bring back to first page which is parent



    //Multiple Tab
    //============

    await page.goto("https://www.amazon.in/")

    const page1=page;

    const page2=await context.newPage()//opening a new tab

    await page2.goto("https://www.youtube.com")

    const page3=await context.newPage()
    
    await page3.goto("https://www.facebook.com")

    //get all the opened tabs

    const all=context.pages()
    console.log(all.length)

    //switch to second

    await all[1].bringToFront()
    console.log(await all[1].title());

    //switch to third

    await all[2].bringToFront()
    console.log(await all[2].title())
      
    await page.waitForTimeout(3000)

}) 

