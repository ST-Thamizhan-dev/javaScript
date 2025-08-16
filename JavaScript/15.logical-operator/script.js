// alrady know logical operator

// we not know how it perform with in process

// first "AND" operator  &&

//example

let a;

// in && operator it see all condition is true and through the out of last value.

a=10 && 20;

console.log(a , Boolean(a));//output:20 true

//in case it false in any condition it through that value

a=0 && 20;

console.log(a , Boolean(a));//output: 0 false

//next "OR" operator ||

//example


a=0||10||20;// or operator through the output in case when the codition true. 


console.log(a , Boolean(a));//output:10 true

a=0 || null || undefined;// in case every condition false it through the last value in output.


console.log(a , Boolean(a));//output:undefine false

//Nullish Coalescing (??) Operator

//example

// The nullish coalescing operator (??) returns the right-hand operand when the left-hand operand is either null or undefined. Otherwise, it returns the left-hand operand. This operator is useful for providing default values.

a=0??20;

console.log(a);//output:0

a=null??20;

console.log(a);//output:20

