// now i going to create same variable name in another file , the variable already stored in global window.

// const user="sunil kumar";

// console.log(user);//output: Uncaught SyntaxError: Identifier 'user' has already been declared (at iife.js:1:1)

// to slove this problem 

/*

immediately invoked function expression
==========================================

syntax

//first
=========

(function(){
  body of the function
})();

or 

(()=>{
    body of the function
})();


//second way
=============

(function (parameter){
body of the function
};
)(parameter);

//third way 
===========

(function(){const name=(user)=>{
    body of the function
};
function invoked or call()
})();
*/

//first way

// (function(){
//     const user="sunil kumar";
//     console.log("good day",user);
    
// })();

// //second way

// (function(user){
//     console.log("hello ",user);
// })("st dev");

// //third way

// (function(){
//     const name=(user)=>{
//         console.log("hello",user);
        
//     }
//     name("st");
// })();