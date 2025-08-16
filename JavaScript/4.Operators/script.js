/*
OPerators
1.Arithmetic operator
2.logical operator
3.comparison operator
4.assignment operator
5.ternary operator

u need to know othen operators

1.concatenation
2.increment and decrement
*/

// Arithmetic Operators

let a = 3;
let b = 10;

console.log("Addition: " + (a + b)); // Output: 13
console.log("Subtraction: " + (a - b)); // Output: 7
console.log("Multiplication: " + (a * b)); // Output: 30
console.log("Division: " + (a / b)); // Output: 3.333...
console.log("Modulus: " + (a % b)); // Output: 1
console.log("pre Increment: " + (++a)); // Output: 11
console.log("pre Decrement: " + (--b)); // Output: 2
// a=5;
// b="5";


// Comparison Operators

console.log("Equal to: " + (a == b)); // Output: true
console.log("Strict Equal: " + (a === b)); // Output: true
console.log("Not Equal: " + (a != b)); // Output: true
console.log("Strict Not Equal: " + (a !== b)); // Output: true
console.log("Greater than: " + (a > b)); // Output: true
console.log("Less than: " + (a < b)); // Output: false
console.log("Greater than or Equal to: " + (a >= b)); // Output: true
console.log("Less than or Equal to: " + (a <= b)); // Output: false

// Logical Operators

let x = true;
let y = false;

console.log("Logical AND: " + (x && y)); // Output: false
console.log("Logical OR: " + (x || y)); // Output: true
console.log("Logical NOT: " + (!x)); // Output: false

// Assignment Operators

let c = 5;
c += 2; // c = c + 2
console.log("Addition Assignment: " + c); // Output: 7

c -= 2; // c = c - 2
console.log("Subtraction Assignment: " + c); // Output: 5

c *= 2; // c = c * 2
console.log("Multiplication Assignment: " + c); // Output: 10

c /= 2; // c = c / 2
console.log("Division Assignment: " + c); // Output: 5

c %= 3; // c = c % 2
console.log("Modulus Assignment: " + c); // Output: 2


// Ternary Operator

/*

The ternary operator is a shorthand way of writing an if-else statement. It takes three operands: a condition, a value if the condition is true, and a value if the condition is false.

The syntax is:

condition ? valueIfTrue : valueIfFalse


*/
let age = 18;
let canVote = (age >= 18) ? "Yes" : "No";
console.log("Can vote: " + canVote); // Output: Yes

//concatenation

let firstName="sunil";
let lastName="kumar";
console.log(firstName+" "+lastName);

//post increment and post decrement.

a=2;
a++;//increment
console.log(a);// Output: 3

a--;//decrement
console.log(a);// Output: 2





