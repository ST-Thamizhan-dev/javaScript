/*
Constructors
=============

In JavaScript, constructors are used to create and initialize objects. They provide a blueprint for generating multiple instances of similar objects with the same properties and methods. 

Here's why we use constructors:

1. Object Initialization – They set up initial property values when a new object is created.
2. Code Reusability – Instead of manually defining properties for every object, constructors automate the process.
3. Encapsulation – They bundle data and functions into a structured object, promoting clean and modular code.
4. Prototype Inheritance – Constructors make it easy to add methods to the object's prototype, improving efficiency


*/

//example

function Person(name,age){
    this.name=name,
    this.age=age
}

let person1= new Person('ST thamizhan',22);
let person2= new Person('ram',20);

console.log(person1);//output: persons {name: 'ST thamizhan', age: 22}
console.log(person2);//output: persons {name: 'ram', age: 20}

//if u want to hold all object in one objct means creat new object pass all new object inside of the object 

//exaple

const persons={
    person1:new Person('sunil kumar',22),
    person2:new Person('ram kumar',19),
    person3:new Person('sasi kumar',20)
}

console.log(persons);


//to Creating an array of Person objects
const persons1 = [
    { key: "person1", value: new Person("ST Thamizhan", 22) },
    { key: "person2", value: new Person("Ram", 20) }
];

console.log(persons1[0].key); // person1
console.log(persons1[0].value.name); // ST Thamizhan
console.log(persons1[1].value.age);  // 20


//task

function BankAccount(ownerName,balance,accountNumber){
    this.ownerName=ownerName,
    this.balance=balance,
    this.accountNumber=accountNumber
    this.deposit=function(amount){
        if(amount>0){
        this.balance+=amount;
        console.log(this.balance);
    }else{
        console.log('u can deposit amount more that 0');
        
    }
}
    this.withdraw=function(amount){
        if(balance>amount){
            this.balance-=amount;
            console.log(this.balance);
            
        }else{
            console.log("u can't withdraw that amoun.");
            
        }
    }
}


let account1= new BankAccount('ST thamizhan',5000,1521451);
account1.deposit(1000);
account1.withdraw(500);
console.log(account1.balance);

console.log("-----------------------------------------");


let account2 =new BankAccount('sunil kumar',6000,653461);

account2.deposit(1000);
account2.withdraw(500);
