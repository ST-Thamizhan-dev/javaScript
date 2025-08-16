/*
Function syntax
----------------
function nameOfFunct(parameter){
    function body
}

this syntax is called as Function declaration

functionName(); this calledas function iinvoked or function call

*/

//example 

function st(){
    console.log("Hello , st");
    
};// this is function declaration

st();// this is function invoked or call


// Next we can also pass parameter in  the programm

function add(num1,num2){
    console.log(num1+num2);
    
}

add(10,5)//this known as passing argement to the function

// the function does not return any values 

let a=add(20,15);

console.log(a);//output: undefine , the function does not return anything


// if u want get the return value from the function use return key

//example

function sub(num1,num2){
    return num1-num2;
}

a=sub(20,5);

console.log(a);//output: 15

//we can also set defult value for the function argument.

//example

function abc(user){
    console.log(user);
}

abc();//output:undefinne

//if u want to slove by defult value

function abc1(user){
    if(!user){
        user="bot";// this method used before ES15
    }
    console.log(user);
    
}

abc1();//output: bot

//after ES15

function abc2(user="bot"){// this is the current version of decleration of defualt value
    console.log(user);
    
}
abc2()//output:bot

//we can also assign object in function

//example

function signup(user){
    return `your are user name ${user.name} and id ${user.id} is successfully registed.`
}

const user={
    id:1,
    name:"st thamizhan",
}

console.log(signup(user)); // this is one way to assign the value for function to object

//another way

console.log(signup({
    id:2,
    name:"sunil kumar",
}));

//in function we can pass agument as array by using "...."

function abc3(...arr){
    let total=0;
    for(let i of arr){
        total+=i;
        
    }    
    console.log(total);
    return arr
}

console.log(abc3(1,2,3,4,5,6,7,8,9,10));//output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

//array as params

function abc5(arr){
    let arrayIndex=Math.floor(Math.random()*arr.length);
    let item=arr[arrayIndex];
    console.log(item);
    
}

abc5([1,2,3,4,5,6,7,8,9]);

//global scope basic

const s=10;

console.log(s,"global scope");

function js(){
    console.log(s,"in function");
};

js();

if(true){
    console.log(s,"in if statement")
}

for (let i = 0; i <= s; i++) {
    console.log(i);
}
console.log("in loop statement");

// this are all global scope access in program

//block scope

function blockScope(){
    let b=10,c=20;//we assign the b and c inside the function we can't access it on out side
    console.log(b+c);
    
}
blockScope()

// console.log(c);//Uncaught ReferenceError: c is not defined

// becase it is a block scope

if(true){
    let d=10;
    console.log(d);
}
// console.log(d);//Uncaught ReferenceError: d is not defined

for(let i=1;i<=s;i++){
    console.log(i);
    
}

// console.log(i);//Uncaught ReferenceError: i is not defined


//every body no var is alwayes global scope

//example
if (true){
    var c=10;
    console.log(c,"i am var ");
    
}

console.log(c);// here c is creater inside the condition statement but it act like a global variable

// but one place var does not act like global scope , it act like block scope in function block

//example


function run() {
    var c=10,d=20;
}

// console.log(d);//Uncaught ReferenceError: d is not defined


//nested scope

if(true){
    let e=10;//here if is the parent of next if so the childe can access the parant variable , but the parant can't access child variable

    if(e>5){
        let f=15;
        console.log(e+f);
        
    }
    // console.log(f);//Uncaught ReferenceError: f is not defined
    
}

// in function

function nestedScope(){
    let g=10;
    function child(){
        let h=20;
        console.log(g+h);
        
    }
    child();
    // console.log(h);//Uncaught ReferenceError: h is not defined
}

nestedScope();

/*
function expression
--------------------

syntax

let st= function(){
    body of the function
}

u can invoke by variable name with parenthases

st();
 */


let expression=function(){
    console.log("hello st");
    
};

expression();

// both function are work as same ,but there is one small problem function expression does not support to hosting so maximum use function decleration

/*

arrow function
---------------

syntax

let st=()=>{
    body of the function
    }

const st=(a,b)=>{
    return a+b;
    }


implicity return 
-----------------
same as that but it directly return the value

const st=(a,b)=>a+b; it automatically return the a+b

 */

//example

//this normall arrow function
const Arrow=(a,b)=>{
    return a+b;
}

console.log(Arrow(10,5));//output: 15

//implicity arrow function

const arrowimp=(a,b)=>a-b;

console.log(arrowimp(10,5));//output: 5 it automatically return the value


//we can also leave off() with single param

const singleParam= a=>a*2;

console.log(singleParam(2));//output: 4

//arrow function using object

//syntan 

/*

const st=()=>({
    name:"st thamizhan",
    age:22,
    })

 */

const arrowObject=()=>({
    name:"st thamizhan",
    age:22,
})

console.log(arrowObject());

