

//npm install -g typescript
//add()
let num:any=20
num=true
console.log(num)


function add2(a:number,b:string):void{
    console.log(a)
}
add2(10,"Hi")

function add():never{
     throw new Error("stop")
}