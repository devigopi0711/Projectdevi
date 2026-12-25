

//one html attached or embedded to another html in same page

import test from '@playwright/test';
test('Frames',async({page})=>{

    // Single Frames
    // =============

     await page.goto("https://demo.automationtesting.in/Frames.html")
     await page.frameLocator('#singleframe').locator("//input[@type='text']").first().fill("Heloo");
    
     const total= page.frames()
     console.log(total.length);
    
     for(let i=0;i<total.length;i++){
        console.log(total[i].url());
        console.log(total[i].name())
        
     for(let i of total){
        console.log(i.url());
        console.log(i.name())

        // Multiple Frames
        // ===============

         await page.getByText("iframe with in an iframe").click()
         const frames=page.frames();
         console.log(frames.length)
         for(let i of frames){
            console.log(i.name());
            console.log(i.url());
         }


        const parent=page.frame({url:"MultipleFrames.html"});
        const child=parent?.childFrames()
        const frame=child?.find(f=>f.url().includes("SingleFrame"));
        await frame?.locator("//input[@type='text']").last().fill("hello");

        //Another way of multiple frames-1
        //==============================

        const parent1=page.frameLocator("#Multiple>iframe")
        const child1=parent1.frameLocator("//div[@class='iframe-container']//child::iframe")
        await child1.locator("//input[@type='text']").last().fill("Hello")

        //Another way of multiple frames-2
        //==============================

        const parachild=await page.frameLocator("#Multiple>iframe").frameLocator("//div[@classs='iframe-container']//child::iframe")
        await parachild.locator("//input[@type='text'").last().fill("Hello")


         //Another way of multiple frames-3
        //==============================

        await page.frameLocator("#Multiple>iframe").frameLocator("//div[@class='iframe-container']//child::iframe").locator("//input[@type='text']").last().fill("Hello")

        await page.waitForTimeout(3000);


})