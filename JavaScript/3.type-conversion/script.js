// type convertion
let a;
a="10";
console.log(a,typeof a);// the type of a is string becase of single or double quotes

/*if u want to convert "a" to number by this method
1.Number()
2.parseInt()
3.unary operator ,like "a=+a"
*/
//see the example one by one

// a=Number(a);

// a=parseInt(a);

a=+a

console.log(a,typeof a);

//let conver number to string 

/*
1.toString();
2.String();

*/

// a=a.toString(a);

a=String(a);

console.log(a,typeof a);


/*
in case the number come in floate 

1.parseFloat();
*/
a="10.5"

a=parseFloat(a);

console.log(a,typeof a);

//NaN come under some ways

console.log(Math.sqrt(-1));
console.log(undefined+undefined);
console.log(1+undefined);
console.log(1+NaN);
console.log("st"/3);












