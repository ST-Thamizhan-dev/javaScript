/*
String 
-------

* the string are denote by single or double quotes.

* using  backticks eg:``  we can store strings and property and some advantage using backticks.

*/
let a;

a='ST Thamizhan';

const name="ST Thamizhan";

const age=22

a=`I am ${name} , My age is ${age}`// output: I am ST Thamizhan , My age is 22 'Type of:' string

//Advantage using of backticks

a=`my friend list":
* tamilarasan
* hanok
* poovesh
* monish
`/* output:
my friend list":
 * tamilarasan
 * hanok
 * poovesh
 * monish
 'Type of:' string

 if u use single or double quotes we can't do this in this way .
*/

//we try this using quotes

// a="my friend list:
// * tamilarasan
// * hanok
// * poovesh
// * monish";  
//if want known the answer just un command and see it.

//we can do it another way

a="my friend list:\n* tamilarasan \n* hanok \n* poovesh \n* monish";
// this output look same like backtickes output


console.log(a , "'Type of:'", typeof a);

// Special Characters
// -------------------

// Character	Description
// \n	New line
// \r	In Windows text files a combination of two characters \r\n represents a new break, while on non-Windows OS it’s just \n. That’s for historical reasons, most Windows software also understands \n.
// \', \", \`	Quotes
// \\	Backslash
// \t	Tab
// \b, \f, \v	Backspace, Form Feed, Vertical Tab – mentioned for completeness, coming from old times, not used nowadays (you can forget them right now).

let b;
a="hello\nworld";

b=`hello
world`;
console.log(a===b);//output: true both are same.

// String lenght

a="hello";//total 5

console.log(a.length);// output: 5

a=`hello\n`;// totall string :5 "\n" is special caractor in javascript

console.log(a.length);//output: 6

//accessing characters

a="hello";//0=h,1=e,2=l,3=l,4=o;

//accessing by index[] and at()

// index[]

console.log(a[0]);//output: h

// at()

console.log(a.at(0));//output: h

// u can easy count the small like hello, hi etc.. in case ther is a sentence u want see it u can event count there is other way to find that

console.log(a[a.length -1]);//using in index

console.log(a.at(-1));//using at()


//in index negative value is show output as undefine

console.log(a[-1]);//output: undefine

// for in loop

for(let s in a){
    console.log(a[s]);
    
}

//for of loop

for (const s of a) {
    console.log(s);
    
}

console.log(a);//normal output:hello  , if u want to capitalise leter using javascript

// IN javascript we can't change the charactor eg:

// a[0]=H; //it through the error in the program


//lowercase

a=a.toLowerCase();

console.log(a);

//we can't upper case the single charactor 

//we can also capitalise first letter by substring() I EXPLAIN substring below

//want to changr it

a="H"+a.substring(1,5);

console.log(a);//output:Hello

//another way

a=a[0].toUpperCase() +a.substring(1,5);

console.log(a);//output:Hello

//uppercase

a=a.toUpperCase();

console.log(a);//output:HELLO


// if u want to conver the string to array by using split() method

a="hello world".toUpperCase();//we can use this way to 

a=a.split(" ");// (" ") in parametor u leave space means where the space in sentence it saperate 

console.log(a);// output:['HELLO', 'WORLD']

a="hello".toUpperCase();

a=a.split("");//("") if not pass any space in the it sapera every letter like the output

console.log(a);//output: ['H', 'E', 'L', 'L', 'O']


//  searching for substring.

a="Widget with id";

console.log(a.split(""));


console.log(a.indexOf("Widget"));//indexof of show the position of string output:0

console.log(a.indexOf("id"));//output:1 but id in 12 position why the indexof showing 1 position .
/*

indexof  search the string one by one charactor in the sentence

so the Widget indexof("id") is position one w**id**get

indexof() is case-sensitive

*/

console.log(a.indexOf("widget"));//output:-1 why becase of in sentence "Widget" W in upper-case in log it in lower-case , so it show -1 means it not in the sentence

// we can also use position in indexof() method eg

console.log(a.indexOf("id"),2);//output:12 before we see that id position is one but now it in 12 , we passed the second parametor where from to start searching

//example function for this indexof() method using while loop

a = "hi i am st , my fullName is st thamizhan , my nick name is st dev";
let target = "st";
let count = 0;


// if want to run while loop program uncomment it

// while (true) {
//     let st = a.indexOf(target, count);
//     if (st == -1) {
//         break;
//     }
//     alert(st);
//     count=st+1;;
// }

// another example
// let d=new Array();

// for(let i in a){
//     let st = a.indexOf(target, count);
//     if (st!=-1){
//         alert(st);
//         d.push(st);
//         count=st+1;
 
//     }
//     else{
//         break;
//     }

// }
// alert(d);

// string using include method

//include() is return true or flase only. example

console.log(a.includes("st"));//output: true the string contain the include string means it return true , if the string not contain that string means it return false

// we can also use position in includes(). Example

console.log("hi i am st thamizhan".includes("hi",3));//output: false because of the position  the output is false

//String we going to see startswith and endswith method.same like include it return true or false only

// let example

console.log("st thamizhan".startsWith("st"));//output: true it check the string start with st.

//we can use position also

console.log("st thamizhan".startsWith("tham",3));//output:true it check the string after 3 position

//endswith()

console.log("st thamizhan".endsWith("zhan"));//output:true startsWith()search from staring point endsWith() search at the end , position also same like startsWith()

//Getting of Substring

//we going to study about slice(),substring() and substr().

//slice()

console.log("st thamizhan".slice(3));//output: thamizhan it start from there 3 index .

// in slice() we can set end number but it take like n-1, Example

console.log("st thamizhan".slice(0,1));//output:s if u not set any end number in that it take all other string show the output

//we can also use negative value in the slice method, example

console.log("st thamizhan".slice(-9));// same like before negative value start from end 

//if you use start with large and with small number it through the output as empty string :"" 

//Example

console.log("st thamizhan".slice(5,2));// there is no output.

//substring()

console.log("st thamizhan".substring(0,1));// the substring is same like slice(), but there is one different between slice and substring , we can start with lager number and end with small number it will automatically swap the two number show the output.

//Example

console.log("st thamizhan".substring(13,3));//output:thamizhan it swap the number as substring(3,13);

//substring not support negative number it treated as 0.

console.log("st thamizhan".substring(-1,3));//output:st , it take -1 as 0.


//substr()

// substr is totally different from slice and substring method

//substr(start ,[.length]); this is syndex for substr()

//Example

console.log("kumar".substr(0,3));//output:kum it take the starting string and take given  length of string

//we can also access negative value in this method

console.log("kumar".substr(-3));//output:mar 

/*
method	                      selects…	                                 negatives

slice(start, end)	    from start to end (not including end)	     allows negatives
substring(start, end)	between start and end (not including end)	 negative values mean 0
substr(start, length)	from start get length characters	         allows negative start

*/
let str = "";
for (let i = 65; i <= 210; i++) {
    str += String.fromCodePoint(i);
}
console.log(str);

// trim() use to clear white space at start and end .

a="        st thamizhan";
console.log(a);
a=a.trim();
console.log(a);

//replace() it use to replace the string . the  first argument is where  you want to change and second is what you want to change .

//Example

a="hello , world";

a=a.replace("world","st");

console.log(a);








