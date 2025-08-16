/*
condition statement in javascript
---------------------------------
1.if ,else
2.else if
3.nested if
4.tenary
5.switch

falsy values and truthy values

falsy 
-----

1.0 
2.""= empty string
3.null
4.undefine
5.false

truthy
------
1.1
2.true
3." "
4.[]
5.{}
this are treated as truthy value

*/

//if statement 

let a=10;

if(a==10){  //
    console.log("Condition is true");   
}

//if else statement

if(a<10){   //the condition so else block is executed

    console.log("condition is true");
    
}
else{

    console.log("condition is false");
    
}


//else if 

if(a<10){ //if ,if statement is true this block is executed in case the condition is flase is it go to next statement "else if".
    console.log("if statement executed");    
}else if(a==10){  // if else if condition is true it execute this block , in case it it false it go two next "else if" or "else" statement
    console.log("else if is statement is execute");
}else{   //in case all condition is false the else block will execute.
    console.log("else block is executed");
}

//nested if 
/*

syntax
=======

if(condition){

    body of if

     if(condition){

        body of if 
    }
}

*/

//example

const age=18;
const licence="No"
if(age>=18){
    if(licence=="yes"){
        console.log("u can drive the bike");
        
    }
    else{
        console.log("u not drive the bike");
        
    }
}
else{
    console.log("wait till u age get 18");
    
}


//ternary ?

//syntax variable a=(condition)?"val1":"val2";

//if the condition is true means "val1" one will executed. 

// if the condition is false the "val2" will executed.

let b= a>=5 ? "true":"false";

console.log(b);

//we can also do like else if statement

//example
a=19;// want u want u change it  and try 

//if u eligible for vote

let c=(a>=18)?"u can vote":
(a==17)?"u want to wait one year":"u not eligible"

console.log(c);

//switch case
/*
switch syntax
--------------

switch (expression) { 
    case value1:
        statement1;
        break;
    case value2:
        statement2;
        break;
    .
    .
    case valueN:
        statementN;
        break;
    default:
        statementDefault;
}



*/

//example

a=2;//it is the expression 
switch (a) {
    case 1://if a=1 means 1 case will execute , if a!=1 means it go to next case where the condition is trur every condition is false defalute block will executed
        console.log("case fist is executed");        
        break;
    case 2:
        console.log("case second is executed");
        break;
    
    default:
        console.log("defult statement is executed");
        break;
}

//truthy value in if statement
//=============================

// how to array problem in if statement

let arr1=[];// this is truthy value so it not get false so ,we goning to use array.length to false the array. 

if(arr1.length>0){
    console.log("array have the list");
}else{
    console.log("array not have the list");
    
}

//how to slove the number 0 problem in if statement

let m=0;//we know 0 is falsy value, we can  slove this by some is "!isNaN" or "m!==undefined"

// example

if (m!==undefined){
    console.log("it working");
    
}else{
    console.log("it not working");
    
}

//another way

if(!isNaN(m)){
    console.log("if statement is executed");
    
}else{
    console.log("else stement is executed");
    
}

//how to solve the object problem in if statement

let obj={};// emty object is truthy value ,so u want slove this problem by "!Object.key(obj)"
//example
if(Object.keys(obj).length>=1){
    console.log("object have the key and values");
    
}else{
    console.log("it not have key and value");
}