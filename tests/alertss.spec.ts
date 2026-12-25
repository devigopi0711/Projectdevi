
//Alerts
//========

//simple-->ok=>accept()
//confirm--> ok/cancel=>accept()/dismiss()
//prompt-->textbox along with ok/cancel=>accept('input')/dismiss()

//page.on(para1,para2)=>should mention before the click
//para1=>event listener=>alert==>should use dialog
//para2=>func=>async ==>parameter(alert stores)==>parameter.accept/dismiss()

//import test,{chromium} from '@playwright/test'

//test('popups',async({page})=>{

    //await page.goto("https://demo.automationtesting.in/Alerts.html")
    //page.on('dialog',async dialog=>{
       // console.log(dialog.type());
        //console.log(dialog.message());
        //await page.waitForTimeout(3000)
        //await dialog.accept();
       // await dialog.dismiss();
        //await dialog.accept("ramkumar")

   // })

    //simple alert

    //const simple=page.locator(".btn.btn-danger")
    //await simple.click();

    //confirm alert

    //await page.getByText("Alert with OK & Cancel ",{exact:true}).click()
    //await page.locator(".btn.btn-primary").click();

    //prompt alert

    //await page.getByText("Alert with Textbox ",{exact:true}).click()
    //await page.locator(".btn.btn-info").click()
//})


//Dynamic alert
//=============



import test, {chromium} from '@playwright/test'

test('popups',async({page})=>{

    await page.goto("https://demo.automationtesting.in/Alerts.html")

    page.on('dialog',async dialog=>{
        const type=dialog.type()
        switch(type){
            case "alert":
                await page.waitForTimeout(2000)
                await dialog.accept();
                break;

                case "confirm":
                    await page.waitForTimeout(2000)
                    await dialog.dismiss();
                    break;

                    case "prompt":
                        await page.waitForTimeout(2000)
                        await dialog.accept('Ram');
                        break;

                        default:
                            console.log("No alert");
                            break;
        }
    })
    
    //simple alert

    //const simple=page.locator('.btn.btn.danger')
    //await simple.click();

    //confirm alert

    //await page.getByText('Alert with OK & Cancel ',{exact:true}).click();
    //await page.locator('.btn.btn-danger').click()

    //prompt alert

    await page.getByText('Alert with Textbox ').click()
    await page.locator('.btn.btn.danger').click();
})