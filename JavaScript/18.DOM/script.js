// to see window object

// console.log(window);

//to see the document

// console.log(window.document);

// console.log(document);// both or same

//to see the body childs

// console.log(document.body);//<h1>Document object model</h1> <script src="script.js"> </script> .

// to see the inner html

// console.log(document.body.innerHTML);// outpt: <h1>Document object model</h1> <script src="script.js"></script>.

// if want to inset any using this method, whole child in the body changed

// document.body.innerHTML="<h1>i am st thamizhan</h1>";// not use this in progamming 

// another method we not use mostly but u want known

// document.write("hello");// this execute that in last of all the contant u create , it not target any element


//document element properties

// to see  all dom list

let output;

output=document.all;

output=document.all[9];

output=document.all.length;

// if want to log all elements

output=document.documentElement;

//to see the head tag and body tag

output=document.head;

output=document.body;

// if u want to see head children and body children

output=document.head.children;

output=document.body.children;

// if u want to known document type or url or domain etc..

output=document.doctype;

output=document.domain;

output=document.URL;

output=document.contentType;


// u can also accuses element and attribute .

output=document.getElementsByClassName("items");

output=output[0].id;

// to change the id 

// output=output[0].id="st";


// console.log(output);

//now we going to single selector

//we actully use " documen.getElementById("something"); " 

console.log(document.getElementById("app-title"));

console.log(document.getElementById("app-title").id);

console.log(document.getElementById("app-title").className);// there  is no class so it emty there

console.log(document.getElementById("app-title").getAttribute("id"));

document.getElementById("app-title").setAttribute('class','st');

document.getElementById("app-title").title="hello";

//we can also stor that

let title=document.getElementById("app-title");

//we can also get/change content

console.log(title.textContent);

title.textContent="st thamizhan";

title.innerText="st thamizhan";

title.innerHTML="<h2>Shopping List</h2>";


// we also change style 

title.style.color="red";

title.style.backgroundColor="black";

title.style.padding="10px";

title.style.borderRadius="10px";

// we can do this with query selector

// we select element with element name , id , className and we can traget the element by sudo or arrtibute like 'input[type="text"]'. 

//example

console.log(document.querySelector('li').innerText);

console.log(document.querySelector('#clear'));

console.log(document.querySelector('.container'));

console.log(document.querySelector('input[type="text"]'));

// if u want to select second element in li means use sudo selectors

console.log(document.querySelector('li:nth-child(2)').innerText);

// if want to change the color of text.i do want to use this big word in full code so i stored in one variable

let item=document.querySelector('li:nth-child(2)');

item.style.color="teal";

//we also select first container or ul elment 

//example

let unorder=document.querySelector('ul');

//if want to style the third element means

let thirdItem=unorder.querySelector(':nth-child(3)');

thirdItem.style.color="orange";

// quarySelectorAll used to select all element in same name .

// example

let listItem=document.querySelectorAll("li");// it store all element in node list inside the array

console.log(listItem);

//if u want to style that means , u can't add style directly to the querySelectorAll().

// listItem.style.color="red"; .it not work, bacase it in array format now ,so it can't access the whole property , we can access by index

//example

listItem[3].style.color="red";

// if want add color to all means use forEach loops

//example

listItem.forEach((item,index)=>{
    item.style.background="grey";
    if(index===0){
        // item.innerText="ST Mobiles"; // now the side button is not showing to slove that problem use innHTML
        //example
        item.innerHTML=`ST Mobiles
          <button class="remove-item btn-link text-red">
            <i class="fa-solid fa-xmark"></i>
          </button>`// noow the problem is sloved
    } 
})
