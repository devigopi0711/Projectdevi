


import test from '@playwright/test'
import Exceljs from 'exceljs'

test("Read,Update & Create a data from excel",async()=>{
       
    const work=new Exceljs.Workbook()
    await work.xlsx.readFile("C:/Users/ADMIN/Downloads/Book1.xlsx")//mentioning excel path
    console.log(work.worksheets.map(s=>s.name))//to print the sheets name in the console


//to get the particular sheet row & column
//========================================

const sheet=work.getWorksheet("Datas")
console.log(sheet?.rowCount)//o/p:6

const row=sheet?.getRow(1)
const cell=row?.getCell(1)
console.log(cell?.value)//value which is a method to print the value in the sheet-o/p:First Name

console.log(row?.cellCount)//o/p:5

console.log(row?.values)//to print all values from the particular row in the array format


//  //Retrieve all rows and columns
//  //=============================

 sheet?.eachRow((row)=>{
    row.eachCell((cell)=>{
        console.log(cell.value)//prints all row and cell value in the normal format
    })})
 

  //sheet?.getRow(1).eachCell((c)=>{c.value})//->if i have only one row and multiple cell, we can use this 
 })
