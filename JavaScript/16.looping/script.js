/**

looping 

1.while loop
2.do while loop
3.for loop
 *for in 
 *for of

 */

 //while loop
 /*
 syntax
 ------

 while (condition) {
     code
     so-called "loop body"
 }

 while loop run the statement if condition is true , it not stop loop till the condition get false


 */

 //example
let a=0;

 while(a<=3){
    console.log(a);//output: 0 1 2 3
    a++;
 }

 //do while loop

 /*

 syntax
 -------

do {
  // loop body
} while (condition);

do while loop execute loop first and check the condition after

  */

//example

do {
    console.log("hi,i am st");
    
} while (a<0);// the condition is false but it execute the bolck first 


//another example for do while loop
a=1;

do{
   let res= 2*a;
   console.log(`2x${a}=${res}`);//output: 2 tables
   a++;
}while(a<=10);

//for loop
/*

syntax
------

for (begin; condition; step) {
  // ... loop body ...
}

for loop is used to run loop within the range we want .
*/

//for loop

for(let f=0;f<3;f++){
  console.log(f);//output:0 1 2
}

/*

Let’s examine the for statement part-by-part:

part		
begin	           let i = 0	   Executes once upon entering the loop.
condition	       i < 3	       Checked before every loop iteration. If false, the loop stops.
body	           alert(i)	     Runs again and again while the condition is truthy.
step	           i++	         Executes after the body on each iteration.

*/
// console.log(f);  // it through the error like f is nod defined , why mean we install the variable inside loop it not visible outside the loop . if want to show the the output out side the u create variable in out side 

//example

let f=0;

for(;f<3;f++)
{
  console.log("it working");
    
}

console.log(f);
console.log("---------------------------");


// we can also creat infinit loop for(;;){}

// BREAK THE LOOP
//----------------

//Normally, a loop exits when its condition becomes falsy.

//But we can force the exit at any time using the special break directive.

//example

for(let a=0;a<=5;a++){
  if(a==3)break;// if a==3 means it stop the loop 
  console.log(a);
}

console.log("--------------------");


//CONTINUE 
//---------

//The continue directive is a “lighter version” of break. It doesn’t stop the whole loop. Instead, it stops the current iteration and forces the loop to start a new one (if the condition allows).

//We can use it if we’re done with the current iteration and would like to move on to the next one

//EXAMPLE

for(let a=0;a<=5;a++){
  if(a==3)continue;// if a==3 it stop the iteration move one to the next iteration 
  console.log(a);// output: 0 1 2 4 5  
}
console.log("------------------------------");

//we not able to do break and continue in ternary "?".

//nested for loop 

for(let i=1;i<=10;i++){
  console.log('table',i);
  for(let j=1;j<=10;j++){
    console.log(`${i}X${j}=${i*j}`);  
  }
  
}

//show arry item using  for loop

let arr7=["sam","ram","savi","manoj"];

for(let i=0;i<arr7.length;i++){
  if(arr7[i]==="ram"){
    console.log("hello ram");
    
  }
  else{
  console.log(arr7[i]);
  }
}