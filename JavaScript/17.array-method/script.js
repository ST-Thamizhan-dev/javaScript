/*

Array methods
===============

1. for each
2. filter
3.map
4.reduce

*/


/*

for each syntax
=================


const arr=[1,2,,3,5,6,7,8,9];

arr.forEach(CallBack function(items,index,array){

      function body

})

*/

// example


const arr=[1,2,3,4,5,6,7,8,9,10,11];//declearation of array

arr.forEach((element,index,array)=>{ //always first parametor denoteded as value of the array , second parametor denote as index of the array , last it denote total arrays.
    console.log(element);
    
})// we going to use arrow function

console.log("-----------------------------------------------");


// challeng

//print only event number in given array 
let arr2=[];
console.log("event number");
arr.forEach((number)=>{
    if(number%2===0){
        console.log(number);
        arr2.push(number)
    }
},);

console.log(arr2);

console.log("--------------------------------");


/*

filter syntax
===============

1.The arr.filter() method in JavaScript creates a new array containing all elements from the original array that pass a specified test implemented by a callback function. It does not modify the original array.


in filter we can stored it in variable.


array.filter(callback function(element, index, array), thisArg);

filter method mostly used as function as condition 

the condition is true means add that element in new array .

*/

// example

// we going to creat same even number using arr.filer method

console.log("using arr.filter");


const evenNum=arr.filter((number)=>number%2===0);

console.log(evenNum);

console.log("--------------------------------");

//chalenge

// log the company which company category is retail

const company=[
    {name:"company one", category:"Finance",stated:1954,ends:2060},
    {name:"company two", category:"retail",stated:1954,ends:2060},
    {name:"company three", category:"Finance",stated:1954,ends:2060},
    {name:"company four", category:"retail",stated:1954,ends:2060},
]

const newcom=company.filter((item)=>item.category==="retail");

console.log(newcom);

/*

Array.map()
===========

using map() we can modify the array element .

example

a=[1,2,3,4].map((ietms)=>items*2);

all the element in the array is multiple by 2.
like this can modify

*/

// example

const Num=[1,2,3,4];

const newNum=Num.map(n=>n*2);// output:[2, 4, 6, 8]

console.log(newNum);

// we can also compain both filte() and other methods as u want

// Example

// here we going to store the even number and we going to multiple by to .

const Num1=[1,2,3,4,5,6,7,8,9,10];

const newNum1=Num1
.filter(n=>n%2===0)
.map(s=>s*2);

console.log(newNum1);//output:[4, 8, 12, 16, 20]

/*

array.reduce()
=============

it use to sum the array element 

example

a=[1,2,3,4,5]a.reduce(a,c)=>a+=c,0;

output:15

reduce syntax
=============

array.reduce(function(accumulator, currentValue)=>,initialValue);

callback Function: This is a function that will be executed on each element of the array. It can accept up to four parameters:

accumulator: The accumulated value from the previous iterations.

currentValue: The current element being processed.

currentIndex (optional): The index of the current element.

array (optional): The original array upon which reduce was called.

initialValue (Optional): This value is used as the initial value for the accumulator. If not provided, the first element of the array is used as the initial accumulator, and the iteration starts from index 1


*/

// Example

const Num2=[1,2,3,4,5];

const newNum2=Num2.reduce((a,c)=>a+=c,0)

console.log(newNum2);//output:15

// challenges in array methods


//1. challenge

// here age is <=25 print the name ,age and email.

const pDetails=[
    {firstName:"sunil kumar",age:22, email:"sunilThevan@gmail.com",number:7092891510},
    {firstName:"ram kumar",age:30, email:"ramkumar@gmail.com",number:7092891511},
    {firstName:"hanok kumar",age:25, email:"hanokkumar@gmail.com",number:7092891512},
    {firstName:"ST thamizhan",age:31, email:"sttahmizhan@gmail.com",number:7092891513},
];

const pDetails1=pDetails
.filter((items)=>items.age<=25)
.map((element)=>({name:element.firstName,age:element.age,eamil:element.email}));

console.log(pDetails1);

//2. challenge

//add only positive number in array .

const num=[2,-30,50,20,-12,-9,7];

const postiveNum=num
.filter((n)=>n>0)
.reduce((a,c)=>a+=c,0);
console.log(postiveNum);

//3. challenge

// capitalize the fist letter in the arry.

const persName=["sunil kumar","hanok kumar","ram kumar"];
const capitalName=persName.map((name)=>name[0].toUpperCase(name)+name.slice(1))

console.log(capitalName);
