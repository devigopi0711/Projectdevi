


import test from '@playwright/test'

test("File Download",async({page})=>{


    //Single File Download
    //====================

    // await page.goto("https://the-internet.herokuapp.com/download")
    // //await page.getByRole("link",{name:'1102__________.png',exact:true})
    // const link=await page.locator("//a[text()='1102__________.png']")
      

    // const [down]=await Promise.all([page.waitForEvent('download'),link.click()])both actions done together, so await is given before promise
    // await down.saveAs('C:/Users/ADMIN/Pictures/Saved Pictures/abc.png')
    // console.log(down.suggestedFilename());
    // await page.waitForTimeout(3000)

    
    //Multiple File Download
    //======================

     await page.goto("https://the-internet.herokuapp.com/download")

     //const files=page.locator("//a[contains(text(),'png')]")
     const files=page.locator("//a[contains(text(),'pdf')]")
     const count=await files.count()

     for(let i=0;i<count;i++)
     {
        const [down]=await Promise.all([page.waitForEvent('download'),files.nth(i).click()])
        const name=down.suggestedFilename()
        await down.saveAs(`C:/Users/ADMIN/Pictures/Saved Pictures/${name}`)
        console.log(`Download:${name}`);//`-which is called backtrics 
     }


    await page.waitForTimeout(3000)     


})