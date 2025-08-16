//Number
//---------

let a;
let num =new Number(5);// now the number rapper by object 

a=num.toString() // the number can change as string

console.log(typeof a);//output:string

// in number length is not work so we use "toString to get it".

//example

a=num.toString().length;

console.log(a);//output: 1

a=num.valueOf(a);

console.log(a);//output: 5


// we can also set decemial size using 
//1.tofixed()
//2.toprecision()

num=5.26556

//toFixed()

a=num.toFixed(2);

console.log(a);//output:5.27 it automaticallt rount it


a=num.toPrecision(2)

console.log(a);//output:5.3 it take first two number and it automatically round it

a=num.toLocaleString("en-US");// it normal we use

// we can see lager posible number in javascript

a=Number.MAX_VALUE;
console.log(a);
// minimum posible 

a=Number.MIN_VALUE;

console.log(a);



