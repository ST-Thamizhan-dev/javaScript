// classlist same like className.

// it list total class in that element

//example

let clist=document.querySelector('.card');
console.log(clist.classList);

//using classlist we can add className.

//example

clist.classList.add('st');

console.log(clist.classList);

//we can also remove that

clist.classList.remove('st');

console.log(clist.classList);

//we can also use toggle class using class list

document.querySelector('button').onclick=toggle;

function toggle(){
    clist.classList.toggle('dark');
    console.log(clist.className);
    
}
