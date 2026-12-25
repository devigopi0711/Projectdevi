

// Update or Replace     
// =================
import test from '@playwright/test'
import Exceljs from 'exceljs'

test("update",async()=>{

const work=new Exceljs.Workbook()
await work.xlsx.readFile("C:/Users/ADMIN/Downloads/Book1.xlsx")//mentioning excel path

const sheet=work.getWorksheet("Datas")
console.log(sheet?.getRow(3).getCell(1).value);//returns the 3rd row 1st cell value which is Ajay

const str=sheet?.getRow(3).getCell(1).value
console.log(typeof(str));//returns the datatype which is string

// //Single value Updated
// //====================

 if(str==="Prem"){
        sheet!.getRow(3).getCell(1).value="Nani"
 }

 sheet!.getRow(3).getCell(1).value="Nani"
 sheet!.getRow(3).getCell(2).value="Dev"//if Nalini then the next cell should update as shree

 sheet!.addRow(["Sree","Ja","Female","Painting","sri@gmail.com"])//to add new row,which will add atlast

 sheet!.insertRow(3,["Ram","kumar","Male","Gardening","prem@hotmail.com"])//inserting a new row in 3rd row

await work.xlsx.writeFile("C:/Users/ADMIN/Downloads/Book1.xlsx")//to save file 
console.log("updated")


})







