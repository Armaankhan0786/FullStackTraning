// console.log("This is my first error");
// modules core, custom, third party module
// keywords - require, module.import

const cus= require("./customModule.js");
console.log(cus.sub(5,4));
console.log(cus.sum(5,2));

const data= require("fs");
data.writeFileSync("abc.txt","Hello, How are you?");
const readData= data.readFileSync("abc.txt","utf-8");
console.log(readData);

const data1=require("os")
console.log(data1.platform())




