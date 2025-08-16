//Array

// Array are used store multiple element in one variable.

//example : const arr=[1,23,45,true,null].

//we creat array in two way
//1. array literal

//a=[];

//2.array constructor 

//a= new Array();

//array basic

let a;

const arry=[12,45,true,null,undefined,"sunil kumar"];

a=arry;

console.log(a);

const name=new Array("ST Thamizhan","hanok","poovesh","ragupathi");

a=name;

console.log(a);


//we can see the total size of array using "length".

a=arry.length

console.log(a);//output:6

// we can also add new element in array using index value.

arry[6]="st thamizhan";

a=arry;

console.log(a);//output:  [12, 45, true, null, undefined, 'sunil kumar', 'st thamizhan']

// We can also exche the value of element value in array

arry[0]="ram";

a=arry;

console.log(a);//output: ['ram', 45, true, null, undefined, 'sunil kumar', 'st thamizhan']

// if don't know the last index, use length to add the element in lost.

arry[a.length]="sam";

a=arry;

console.log(a);//output: ['ram', 45, true, null, undefined, 'sunil kumar', 'st thamizhan', 'sam']


// Arry medhods

let x;

const num=[10,15,35,40,60];

num.push(70);// push used to add new element at lost 

console.log(num);//output:[10,15,35,40,60,70]

num.pop();//pop used to delete lost element

console.log(num);//output: [10,15,35,40,60]

// you can all add element in first index

num.unshift(5);//unshift used to add new element in first index

console.log(num);//output:[5,10,15,35,40,60]

num.shift();//shift used to delete the first element

console.log(num);//output:[10,15,35,40,60]

num.reverse()//reverse used to reverse the array 

console.log(num);//output:[60, 40, 35, 15, 10]

// this are all basic method in js. there more method in js 

//concat() is use to add new element u want but it not effect that variable element we can stored i new variable

//example

num.concat([70,80]);

console.log(num);//output: [60, 40, 35, 15, 10] there is no changes in there u need to store in new variable

x=num.concat(70,80);//we can add like this or([70,80]),([70],[80]),(70,[80]) this or the possible to add a new element  useing concat()

console.log(x);//output:[60, 40, 35, 15, 10, 70, 80]

// if u want to concat an object

//example

x=num.concat({0:"sunil",
    1:22,
    length:2
})

console.log(x);//output: [60, 40, 35, 15, 10, {…}] like this if u want to remove that curlybacket"{}" use "Symbol.isConcatSpreadable"
x=num.concat(
    {0:"sunil",
    1:22,
    [Symbol.isConcatSpreadable]:true,
    length:2
});
console.log(x);//ouput:[60, 40, 35, 15, 10, 'sunil', 22]

//example



// splice() it is used to delete or remove that element from the array 

//example
// delete num[1];// is use in old javascript it leave the empty sapace in the array

//eg : [empty, 35, 15, 10]

// so we use splice for that 


x=num.splice(0,1);// splice()first argement us index of the element and second argement is use to how many element u going to delete

console.log(num);//output: [40, 35, 15, 10]

// if u want to which number is delete

console.log(x);//output: [60]

//slice() same like in argment process but one big different in that is it not make change in the array we can store in new variable

x=num.slice(3,4)//slice()first argement is use to index of the element and second argement is pocision -1 of the element

console.log(x , num);// output: [10] , [40, 35, 15, 10]


//Nester,concat and spread

let m;

const socialMedia= new Array("facebook","instagram","whats up","telegram");

const browser= ["opera","chrome","brave","edge"];

// u want to add both array to single .

//Nested array

// socialMedia.push(browser); // i comment this for concat process

console.log(socialMedia);//output: ['facebook','instagram','whats up','telegram',[ 'opera', 'chrome', 'brave', 'edge' ]]

//or

m=[socialMedia,browser]

console.log(m);//output: [Array(5), Array(4)]

// if want access the array element by using index

//example if want accesss browser element 

console.log(m[1][0]);//output: opera if ther more siblince array use another [];

//if u want to connect both array using concat()

//concat

// m=socialMedia.concat(browser);// i comment this for spread process

console.log(m);//output:['facebook', 'instagram', 'whats up', 'telegram', 'opera', 'chrome', 'brave', 'edge'].

//spread denote by(...)

m=[...socialMedia,...browser];

console.log(m);//output: ['facebook', 'instagram', 'whats up', 'telegram', 'opera', 'chrome', 'brave', 'edge']

// spread is mostly used in objects

const st={1:{name:"sunil",age:22},2:{name:"hanok",age:21}};

const ms={3:{name:"sam",age:20}};

x={...st,...ms};

console.log(x);/*output:
1:{name: 'sunil', age: 22}
2:{name: 'hanok', age: 21}
3:{name: 'sam', age: 20}
*/


const number=[1,2,3,4,[5,6],7,8,9]

console.log(number.flat());//output:[1, 2, 3, 4, 5, 6, 7, 8, 9]

//Array 

x=Array.isArray(number);

console.log(x);//output: true  ,the number naot array means it show as false

//Array of

let n=1;
let o=2;
let p=3;

const conn=Array.of(n,o,p);

console.log(conn);//output:[1, 2, 3]

//Array from

x=Array.from("st thamizhan")

console.log(x);//output: ['s', 't', ' ', 't', 'h', 'a', 'm', 'i', 'z', 'h', 'a', 'n']


//forEach() it is used to run the array or object in loop

/*

syntax for forEach

array.forEach(callbackFn, thisArg);

Parameters
------------

callbackFn: A function to execute for each element in the array. It takes three arguments:

1.element: The current element being processed in the array.

2.index: The index of the current element being processed in the array.

3.array: The array forEach() was called upon.

thisArg (optional): A value to use as this when executing callbackFn

ther are two ways to use foreach loop
---------------------------------------


*/

// example



console.log("-------------------------");


// first way
//------------


let count=0;
let fruit=["apple","orange","fig","mango","watermallon"];// installation of array

// next create a display function for forEach()
function display(element,index){
    console.log(element,index);
}

//next u want to alter the element in the function as u want here.

function capitalFirstLetter(element,index,array){
    array[index]=element.charAt(0).toUpperCase().concat(element.slice(1));
}
fruit.forEach(capitalFirstLetter);
fruit.forEach(display);

console.log("-------------------------");


//second way
//------------

// here it same as above function but is easy way to write and understand
fruit.forEach((item,index)=>{//in forEach() parameter shoud contain first element in array = item, second one index of the array=index,third one is total array= array.
    console.log(item.toLocaleUpperCase(),index);
    
})