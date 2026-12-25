


import {test,expect} from "@playwright/test";

// test.beforeAll(()=>{
//     console.log("Start");//executes before All
// })

// test.afterAll(()=>{
//     console.log("End");//executes towards end
    
// })        

// test("sce1",async()=>{
//     console.log("Heloo");
    
// })

// test("sce2",async()=>{
//     console.log("Hi guys");

// })

// test.beforeEach(()=>{
//     console.log("Login");//executes before each test
    
// })

// test.afterEach(()=>{
//     console.log("Screenshot");//executes after each test
    
// })

//test.Skip() ->to skip the test cases without executing it
//=======================================================

// test("Login",async({page})=>{

//     test.skip()
    
//     await page.goto("https://adactinhotelapp.com/")

//     await page.locator("#username").fill("javthgreens")
//     await page.waitForTimeout(3000)
// })

//test.only()->to execute only the particular test cases
//====================================================

// test("Login1",async({page})=>{

//     await page.goto("https://adactinhotelapp.com/")

//     await page.locator("#username").fill("javthgreens")
//     await page.waitForTimeout(3000)
// })

// test.only("Login2",async({page})=>{

//     await page.goto("https://adactinhotelapp.com/")

//     await page.locator("#username").fill("Prem")
//     await page.waitForTimeout(3000)
// })

// test("Login3",async({page})=>{

//     await page.goto("https://adactinhotelapp.com/")

//     await page.locator("#username").fill("Kishore")
//     await page.waitForTimeout(3000)
// })

//test.fail()->expect to fail the test cases
//========================================

// test("Login",async({page})=>{

//     test.fail()
    
//     await page.goto("https://adactinhotelapp.com/")

//     await page.locator("#username").fill("Javthgreens")//passed correctly..so,the o/p failed
//     await page.waitForTimeout(3000)
// })

// test("Login",async({page})=>{

//     test.fail()
    
//     await page.goto("https://adactinhotelapp.com/")

//     const user=await page.locator("#username").fill("javthgreens")//expected to be null but passed ..so, o/p passed
//     expect(user).toBeNull()
    
//     await page.waitForTimeout(3000)
// })

 
//test.fixme()->mark the test as need to be fix and skip execution, bcos it is not fixed yet
//========================================================================================

// test("Login",async({page})=>{

//     test.fixme()
    
//     await page.goto("https://adactinhotelapp.com/")

//     await page.locator("#username").fill("javthgreens")
//     await page.waitForTimeout(3000)
// })


//test.slow()->to slow down the process 3 times(90 sec) to the actual time 30sec
//==============================================================================

// test("Login",async({page})=>{

//     test.slow()
    
//     await page.goto("https://adactinhotelapp.com/")

//     await page.locator("#username").fill("javthgreens")
//     await page.waitForTimeout(3000)
// })

//test.setTimeout()->to give hardcoded wait for code exe
//=======================================================


// test("Login",async({page})=>{

//     test.setTimeout(7000)
    
//     await page.goto("https://adactinhotelapp.com/")

//     await page.locator("#username").fill("javthgreens")
//     await page.waitForTimeout(3000)
// })


//test.describe()->groups the test cases into a single test case
//===============================================================
// test.describe("Adactin Hotel",()=>{

// test("Login",async({page})=>{

//     await page.goto("https://adactinhotelapp.com/")

//     await page.locator("#username").fill("javthgreens")
//     await page.waitForTimeout(3000)
// })

// test("Search Page",async({page})=>{

//     await page.goto("https://adactinhotelapp.com/")

//     await page.locator("#username").fill("javthgreens")
//     await page.waitForTimeout(3000)
// })

// })


//test.step()->divides the test cases into smaller steps
//======================================================

//  test("Login",async({page})=>{

//     test.step("url",async()=>{

//          await page.goto("https://adactinhotelapp.com/")

//    })

//    await test.step("passing username",async()=>{

//      await page.locator("#username").fill("javthgreens")

//    })
    
//    await page.waitForTimeout(3000)
// })

 
//test.use()->config fixtures and browser settings
//================================================

// test("Login",async({page})=>{

//     test.use({
//         viewport:{
//             width:1280,
//             height:720
//         }
//     })
//     await page.goto("https://adactinhotelapp.com/")

//     await page.locator("#username").fill("javthgreens")
//     await page.waitForTimeout(3000)
// })

//describe.configure-
//=============================================

//     test.describe("Search Page",()=>{

//         test.describe.configure({
//             retries:2
//         })
        
//     test("Login",async({page})=>{

//     await page.goto("https://adactinhotelapp.com/")
//     await page.locator("#username").fill("javthgreens")
//     await expect(page.locator("#username"))toHaveValue("Wrong")
//     await page.waitForTimeout(3000)
// })

//     test("Login2",async({page})=>{

//      await page.goto("https://adactinhotelapp.com/")
//      await page.waitForTimeout(3000)
// })
//     })


    

 





    


    

 




    

 



    

 



    

    




    

 