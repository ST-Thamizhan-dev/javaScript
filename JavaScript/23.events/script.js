//event are used to run the task like onclick or odblclick etc...
/*

syntax
-------
element.addEventListener('event name without ON',function(){
        
              function body;
});



//example

// here we going to remove list items by event listener
let clear=document.querySelector('#clear');// thisis element of the event
let items=document.querySelector('ul');// this item we going to alter
// let li=document.querySelectorAll('li');
clear.addEventListener('click',()=>{  //inside the qutes event like onclick 
    items.textContent='';
    // items.remove();
 });

 // now we going to moues event we mostly used.

 
/*

==========================================================================
| Event	            |       Occurs When                                  |
==========================================================================
| onclick	        |     user clicks on an element                      |
--------------------------------------------------------------------------
| oncontextmenu	    |     A user right-clicks on an element              |
--------------------------------------------------------------------------
| ondblclick	    |     A user double-clicks on an element             |
--------------------------------------------------------------------------
| onmousedown	    |     A mouse button is pressed over an element      |
--------------------------------------------------------------------------
| onmouseenter	    |     The mouse pointer moves into an element        |
--------------------------------------------------------------------------
| onmouseleave	    |     The mouse pointer moves out of an element      |
--------------------------------------------------------------------------
| onmouseout	    |     The mouse pointer moves out of an element      |
--------------------------------------------------------------------------
| onmouseover	    |     The mouse pointer moves onto an element        |
--------------------------------------------------------------------------
| onmouseup	        |     A mouse button is released over an element     |
--------------------------------------------------------------------------   
*/

//examples for contextmenu

let logo=document.querySelector('img');
let body=document.querySelector('body')
logo.addEventListener('contextmenu',()=>{
    body.style.backgroundColor='teal';
});


//example for double click

logo.addEventListener('dblclick',()=>{
    console.log("mouse event");
    
})


// drag event

/* 
======================================================================
| Event          |       	Occurs When                              |
======================================================================
| ondrag	     |     An element is being dragged                   |
----------------------------------------------------------------------
| ondragend	     |     A user has finished dragging an element       |
----------------------------------------------------------------------
| ondragenter	 |     A dragged element enters the drop target      |
----------------------------------------------------------------------
| ondragleave	 |     A dragged element leaves the drop target      |
----------------------------------------------------------------------
| ondragover	 |     A dragged element is over the drop target     |
----------------------------------------------------------------------
| ondragstart	 |     A user starts to drag an element              |
----------------------------------------------------------------------
| ondrop	     |     A dragged element is dropped on the target    |
----------------------------------------------------------------------

*/

let drag=document.getElementById('st');
let Traget=document.getElementById('drag-end');

function dstart(event){
}