

import test from '@playwright/test'

test("MouseActions",async({page})=>{

    await page.goto("https://www.amazon.com")
    
    // const gm=page.getByLabel("Search Amazon.in")
const gm=page.getByRole("searchbox",{exact:true})
await gm.focus()
await page.waitForTimeout(3000)

await gm.fill("iphone")
await page.waitForTimeout(3000)

await gm.dblclick()
await page.waitForTimeout(3000)

await gm.click({button:"right"})
await page.waitForTimeout(3000)

await page.mouse.wheel(0,1000)
await page.waitForTimeout(3000)

await page.mouse.wheel(0,1000)
await page.waitForTimeout(3000)

await page.mouse.wheel(0,-1000)
await page.waitForTimeout(2000)
})

// 0,100->down
// 0,-200->up
// 500,0->hor left
// -500,0->hor right