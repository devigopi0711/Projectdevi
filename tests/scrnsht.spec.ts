import test from "@playwright/test";



test("Screenshots",async({page})=>{

    //screenshot->3 ways->page(currently showing area),fullpage(entire coverage),target element

    
    //Currently showing area-->current page
    //=====================================
    
    await page.goto("https://amazon.in")

    await page.screenshot({path:'page.png'})
    await page.waitForTimeout(3000)

    //fullpage screenshot
    //===================

    await page.goto("https://amazon.in")


    await page.screenshot({path:'test-results/report/ss/full1.png',fullPage:true})
    await page.waitForTimeout(3000)

    //target element=>amazon logo
    //===========================

    await page.goto("https://amazon.in")
     
    const logo=await page.getByRole("link",{name:'Amazon.in',exact:true})
    await logo.screenshot({path:'test-results/tar.png'})

    await page.waitForTimeout(3000)

    

})