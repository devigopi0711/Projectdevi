

import {test,expect} from '@playwright/test'

test('Assertion',async({page})=>{

    await page.goto("https://adactinhotelapp.com/index.php")

    await page.locator("#username").fill("javthgreens")
    await page.locator("#password").fill("Greens@12345")
    await page.locator("#login").click()

    await page.waitForURL("https://adactinhotelapp.com/SearchHotel.php")//explicit wait

    const user=page.locator("//input[@id='username_show']")
    const res1=await user.isVisible()//return in boolean format
    console.log(res1)

    await expect(user).toBeVisible();
    console.log("username validated");
    





    await page.waitForTimeout(3000)


})