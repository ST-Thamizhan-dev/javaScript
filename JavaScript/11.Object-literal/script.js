//Object - literals
//-----------------

// this are commonly see as keys and values pairs.

/*

syntax
-------
1. objetr literal

const varNam={
key1:val1,
key2:val2,
key3:val3,
}

curleybreacket "{}" use to denote objects

another way to create object
----------------------------

2. object constructor

const varNam1= new Object();

varNam1.key1=val1;
varNam1.key2=val2;
varNam1.key3=val3;

 */

//example

let x;

const person=new Object();// we installaization object in this line.

person.name1="st thamizhan";//adding key and value outside the object using object name with dout"."what key u going to and it value.

person.age1=22;

person.location1="chennai";

x=person;

console.log(x);//output:{name: 'st thamizhan', age: 22, location: 'chennai'}

// maximum use curly breacket to creat objects.

//if want call object name only means

console.log(x.name);//output: st thamizhan

//another way
//--------------

console.log(x["name"]);//output:st thamizhan



//we can add anything inside the  objects like array and another object and function extra.

//example

person.friendList=["hanok","poovesh","tamilarasan"]

console.log(x);//output:{name: 'st thamizhan', age: 22, location: 'chennai', friendList: Array(3)}

// if u want to access the array inside object 

console.log(x.friendList);//output: ['hanok', 'poovesh', 'tamilarasan']

//if want to access the first index of the element means

console.log(x.friendList[0]);//output: hanok

//creating objet inside new object

person.address={
    street:"7th street",
    area:"NSK nagar",
    state:"chennai"
}

//if u want to access the object that inside the object

console.log(x.address.street);//output: 7th street

console.log(x.address["area"]);//output: NSK nagar

console.log("--------------------");


//object spread operators

const hk={name:"hanok",age:21,location:"chennai"};

x={person,hk};/*{
    person: {
      name1: 'st thamizhan',
      age1: 22,
      location1: 'chennai',
      friendList: [ 'hanok', 'poovesh', 'tamilarasan' ],  
      address: { street: '7th street', area: 'NSK nagar', state: 'chennai' }
    },
    hk: { name: 'hanok', age: 21, location: 'chennai' }   
  }   
  }*/

console.log(x);/*{
   {person: {…}, hk: {…}}
   hk:{ 
   age: 21
   location: "chennai"
   name: "hanok"
   }
   person:{
    name1: 'st thamizhan',
    age1: 22,
    location1: 'chennai',
    friendList: [ 'hanok', 'poovesh', 'tamilarasan' ],    
    address: { street: '7th street', area: 'NSK nagar', state: 'chennai' },
    name: 'hanok',
    age: 21,
    location: 'chennai'
    }
  }
*/


console.log("------------------------");


x={...person,...hk};

console.log(x);

//if want to check the key is ther are not using hasOwnProperty().

x=person.hasOwnProperty("name1");

console.log(x);//output:true

//if want to print object key in array use Object.keys().

x=Object.keys(person);//pass the object variable as argument.

console.log(x);//output: ['name1', 'age1', 'location1', 'friendList', 'address']

// if u want see the only values of the object using object.values().

x=Object.values(person);

console.log(x);//output:['st thamizhan', 22, 'chennai', Array(3), {…}]

console.log("------------------------");

//if u want the key and values as pair array mean use object.event().

x=Object.entries(person);

console.log(x);/*output:[
    [ 'name1', 'st thamizhan' ],
    [ 'age1', 22 ],
    [ 'location1', 'chennai' ],
    [ 'friendList', [ 'hanok', 'poovesh', 'tamilarasan' ] ],
    [
      'address',
      { street: '7th street', area: 'NSK nagar', state: 'chennai' }

*/


//we can also use delet in object 

delete person.address;// delet use to delet the element inside the element 

x= person;

console.log(x);/*

]
{
  name1: 'st thamizhan',
  age1: 22,
  location1: 'chennai',
  friendList: [ 'hanok', 'poovesh', 'tamilarasan' ]
}

*/


//we also give same as store value in object


let name1="st thamizhan";

let name2="ram kumar";

let name3="sai";

let name4="ravi"

// const names={
//   name1:name1,
//   name2:name2,
//   name3:name3,
//   name4:name4,
// }              in comment this for another type

// console.log(names);//output:{name1: 'st thamizhan', name2: 'ram kumar', name3: 'sai', name4: 'ravi'}

// this way u a can add element in object

//another to add element in objects

const names={
  name1,
  name2,
  name3,
  name4,
}

console.log(names);//output: {name1: 'st thamizhan', name2: 'ram kumar', name3: 'sai', name4: 'ravi'}

//same output

console.log(names.name1);//output: stthamizhan

//destructuring

const st={
  id:312113751,
  name:"sunil kumar",
  age:22,
  isAdmin:true,
  address:{
    no:155,
    street:"7th street",
    nagar:"NSK Nagar",
    state:"chennai",
    dist:"tamilnadu"
  }
}

// const {id}=st;// we use "st.id" to get id as output , this is destructuring in object

// console.log(id);//output: 312113751

//if u want to access all element in one way

const{ id,name,age,address:{street,state,dist,no,nagar}}=st;// address:{street} is used to access the inner element of address

console.log(nagar);// use any name inside const curly bracket

//destructuring using by change key value of object.

//example
const{id:rollId}=st//in this {id:rollId} the key id is change to rollId.

console.log(rollId);

// we can also use destructuring array

let arr=[24,51,65,78,62];

const [one,two,...nums]=arr// in this [one,two] normal destructuring , if use "..." it spread from first two element.

console.log(one,nums);


