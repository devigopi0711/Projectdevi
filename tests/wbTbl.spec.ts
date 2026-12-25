


import test from "@playwright/test";


test("WebTable",async({page})=>{

    await page.goto("https://demoqa.com/webtables")

    //await page.getByRole("table")
    const tbl=page.locator("table")
    const tx=await tbl.locator('th').allInnerTexts()//it prints everything inside an array[..]
    //console.log(tx)

    for(let i of tx){
        console.log(i)//it prints one by one
    }

    const td=await tbl.locator("td").allInnerTexts()
    console.log(td.length)

    for(let i of td){
        if(i=='Cierra')//in javascript has one stmt, if loop curly braces is optional
    console.log(i)
    }
    

    const tr=await tbl.locator("tr").allInnerTexts()
    console.log(tr[0])//it returns the 1st row

    for(let i of tr){
    console.log(i)//it returns all three rows
    }
  
    await page.waitForTimeout(3000)

})