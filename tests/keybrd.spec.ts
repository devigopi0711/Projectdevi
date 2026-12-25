
// press->press auto release
// type->pass values
// down->press the button
// up->to release the button



import test from '@playwright/test';
test("Keyboard",async({page})=>{

    await page.goto("https://www.amazon.in/")
    
    for(let i=0;i<5;i++){
        await page.keyboard.press("Tab");
    }
    //await page.waitForTimeout(10000)

    await page.keyboard.type("iphone")
    await page.waitForTimeout(5000)
    await page.keyboard.down("ArrowDown")
    await page.keyboard.up("ArrowDown")
    await page.keyboard.down("ArrowDown")
    await page.keyboard.up("ArrowDown")
    await page.keyboard.press("ArrowDown")
    await page.waitForTimeout(3000)

      await page.keyboard.press("Enter")
    

await page.waitForTimeout(1000)
})