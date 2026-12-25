

import test from '@playwright/test'


test("File Upload",async({page})=>{

    await page.goto("https://demo.automationtesting.in/Register.html")

    const fle=page.getByRole("button",{name:'Choose File',exact:true})
    await fle.setInputFiles("C:/Users/ADMIN/Desktop/Resume1.docx")
    await page.waitForTimeout(3000)

})