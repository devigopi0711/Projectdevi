

import test from '@playwright/test'

test("Navigation",async({page})=>{

await page.goto("https://adactinhotelapp.com/")

await page.locator("#username").fill("javthgreens")
await page.locator("#password").fill("Greens@12345")
await page.getByRole("button").click()
//await page.locator("#login").click()
//await page.click("#login")

await page.waitForTimeout(3000)
await page.goBack()

await page.waitForTimeout(3000)
await page.goForward()

await page.waitForTimeout(3000)
await page.reload()

await page.waitForTimeout(3000)

})