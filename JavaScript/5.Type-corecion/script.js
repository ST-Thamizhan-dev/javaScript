// Type coercion in javascript

//ther two type coercion 
/* 
1.implicitly

2.explicitly
*/

//implicitly coercion

let a;

a=5+"5";// in this case 5 concatenate  to the number and it conver the typeo of to string Output: 55

a=5+Number("5"); // in this case the Number() method use to conver the string to number so it normal 5+5

a=5*"5"; // in this case the string conver to number 

a=5+null;// output: 5 ,5+0 so it 5

a=5+true;// output: 6 ,5+1=6 so it 6

a="5"+"5"-'5';// output: 50 ,'5'+'5'=55-'5' so it 50; in javascript + with string known as concadination but other operator not act like that


console.log(Number(true));

console.log(Number(false));



console.log(a,typeof a);








