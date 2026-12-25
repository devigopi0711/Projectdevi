
import test from '@playwright/test'

test("Debug",async({page})=>{

    //Debug -->execute the debug mode from start-->npx playwright test Debugmode.spec.ts
    //=====

    await  page.goto("https://adactinhotelapp.com")
    await page.locator('#username').fill('javthgreens');
    //await page.pause()-->to pause the execution from this line it start the debug mode
    await page.locator('#passord').fill('Greens@12345');
    await page.waitForTimeout(3000)


})