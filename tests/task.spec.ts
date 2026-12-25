import test from '@playwright/test'

test("Ticket New",async({page})=>{

    await page.goto("https://ticketnew.com/movies/chennai")
  
    await page.locator("//div[contains(@class,'dds-cursor-pointer dds-flex')]").first().click()
    
    //await page.locator("(//input[contains(@class,'dds-rounded-lg dds-outline-none')])[2]").fill("Ramayana")
    await page.keyboard.type("Ramayana")
   
    //await page.locator("(//h5[text()='Ramayana'])[2]").click()
    await page.locator("//h5[text()='Ramayana']").nth(1).click()
     
    await page.getByRole("button",{name:'Proceed',exact:true}).click()

    await page.getByRole("button",{name:'Saturday5',exact:true}).click()

    await page.locator("//li[@role='button']//parent::div[text()='03:45 PM']").click()

    await page.getByRole("button",{name:'available  seat, class DIAMOND 3D, row C, column 1, price 213  ',exact:true}).click()

    await page.getByRole("button",{name:'Proceed',exact:true}).click()

     for(let i=0;i<3;i++){
      await page.keyboard.press("Tab")
     }

    await page.keyboard.type("8838130494")

    await page.getByRole("button",{name:'Continue', exact:true}).click()

    await page.screenshot({path:'Task1.png',fullPage:true})
    
    await page.waitForTimeout(3000)


})
