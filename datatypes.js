//datatypes
//primitive
// 7 types : String , Number, boolean , BigInt, null, undefined , symbol
let name =  "piyush"
let num = 120 + 120
const score  =  true
let big_number =  56652233444422344n
let glasses; // undefined
const log =  Symbol("123")
const another_log =  Symbol("123")
console.log(log === another_log)


// referencetypres
// functions , arrays , objects
const arr = [1,2,3,4,5]
const obj = {
    name : "piyush",
    age : 23,
    marks : 100,
    sex : "male"
}
const func = function(){
    //adding two numbers // no parameters
    return 5 + 10;
}
// with parameters
const func2 = function(a,b){
    return a + b;
}

console.log(func2(5,10)) // 15
console.log(obj);
