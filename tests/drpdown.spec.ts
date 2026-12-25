


import test from "@playwright/test";


test("DropDown",async({page})=>{

    // Single Dropdown
    // ===============

    // await page.goto("https://demo.automationtesting.in/Register.html")
    // const single=page.locator("//select[@type='text']").first()
    // //const single=page.locator("#Skills")
    
    // await single.selectOption({label:'Configuration'})//label is called text

    // //const single=page.locator("//select[@type='text']").first().selectOption({value:'Configuration'})
   
    // //await page.selectOption("Skills",{index:14})

    // await page.waitForTimeout(3000)


    // Multiple Dropdown
    // =================

    await page.goto("https://demoqa.com/select-menu")
    const selected= await page.selectOption("#cars",[{value:'volvo'},{value:'audi'}])//multi-select should give in array

    //deselect

    await page.selectOption("#cars",[{value:'audi'}])//deselect  one

    //deselectAll

    await page.selectOption("#cars",[])//empty array

    //get all options & print in console
    //==================================

    //const drop= page.locator("#cars")
    //console.log(await drop.allInnerTexts())//o/p:[ 'Volvo\nSaab\nOpel\nAudi' ]

    //const drop1= page.locator("#cars>option")
    //console.log(await drop1.allTextContents())//o/p:[ 'VolvoSaabOpelAudi' ]

   const t=await page.locator("//select[@id='cars']//option").all() //all is used take all

    for(const i of t)
    {
    console.log(await i.innerText())//prints one by one with out an array bracket
    }
   
    //get only selected option
    //========================

    await page.locator("#cars").evaluateAll((data)=>{
        const select=data[0] as HTMLSelectElement
        return Array.from(select.selectedOptions).map(option=>option.value)
    })
           console.log(selected)

       await page.waitForTimeout(3000)

 

    
    
    


})