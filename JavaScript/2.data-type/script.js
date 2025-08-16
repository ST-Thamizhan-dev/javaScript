/*There are two type of data in javascript 

 primitive and non-primitive (reference)

 in primitive there are 7 type 
 
 1.number 
 2.string
 3.boolean
 4.null
 5.undefine
 6.symbol
 7.bigint

 non-primitive or reference

 1.object
 2.array
 3.function
 4.date
*/

//Number 

let a; // creat a varible to store the value

a=5;

console.log(a,typeof a);

//String

a="st thamizhan";

console.log(a,typeof a);

//Boolean

a=true;

console.log(a,typeof a);

//null

a=null;

console.log(a,typeof a); // the typeof  null is a object it was bug in javascript historical it not resolved , in morden it not reslove but it change as primitive data type in javascript

//Undefine 

a=undefined;

console.log(a, typeof a);

//Symbol 

a=Symbol();

console.log(a);

//symbol are unique used for specify the value in javascript , mostly used for id's 

//Bigint

a=12131251n; // the n is denote as bigint in the javascript 

//9007199254740995n this the bigint number 

console.log(a , typeof a);

//non-primitive data type

//Array

a= new Array(1,2,true,"st thamizhan");

console.log(a,typeof a);// the typeof array is object in javascript array have holded all datatype by list  in array and differnce functionality

//Object


a={
name:"st thamizhan",
age:22
}
console.log(a,typeof a);

//Object are object in typeof , object are creat with key and values

//Function

function st(){// if u want to create the function first write function key world next name of the function last what the function want to do in the curly bracket
    /*
    syntax
    function name(){
      what u want to do
    } 
     */  
    console.log("hello world");
}

st();// this called function callback

console.log(typeof st);// typeof is function

//Date

a=new Date();//this is common way to call date function 

console.log(a);

//if u want to know the year or month or date

let b;

b=a.getFullYear();//Year

console.log(b);

b=a.getMonth();// Month

console.log(b);

b=a.getDate();//Date

console.log(b);

console.log(typeof a);//typeof date is object we asscess all by dot it simier to to the object

