

import test from '@playwright/test'
import Exceljs from 'exceljs'


//Create a New Excel File
//=======================

test("Create a new file",async()=>{

const work2=new Exceljs.Workbook()

const sheet2=work2.addWorksheet("MornBatch")

sheet2?.addRow(["Sri","NIdhi",20])
sheet2?.addRow(["Sai","dharshan",20])

await work2.xlsx.writeFile("C:/Users/ADMIN/Desktop/xlsample.xlsx")

console.log("created");
})