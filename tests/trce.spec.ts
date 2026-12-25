import test from "@playwright/test";



test("Trace",async({page,context})=>{

    await context.tracing.start({
        screenshots:true,
        snapshots:true,
        sources:true
    })
    await page.goto("https://demo.automationtesting.in/Register.html")

    const fle=page.getByRole("button",{name:'Choose File',exact:true})
    await fle.setInputFiles("C:/Users/ADMIN/Desktop/Resume1.docx")
    await page.waitForTimeout(3000)

    await context.tracing.stop({
          path:'trace.zip'
    })

}
)