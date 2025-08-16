/*

1.Understanding the DOM Tree
==============================

Imagine your web page as a family tree, where every element is a family member connected by bonds of parent-child relationships. The topmost node is the Document Node (the root) from which all other nodes branch out. For example:

1. Document Node: The root of your HTML document.
2. Element Nodes: These include HTML elements such as <html>, <head>, <body>, <div>, <p>, etc.
3. Text Nodes: These nodes contain the text inside your HTML elements.
4. Attribute Nodes: Although attributes (like id, class, and style) are not children in the same sense as other nodes, they are properties of element nodes.
5. Comment Nodes: Any comments you add within your HTML that help you document the code.
                      
                   ---------------------------------xxxxxxxxxxxxxxxxxxxx-----------------------------------

2.Different nodes in the DOM have different purposes. Below is a table summarizing the most common types:
====================================================================================================================================
| Node Type      | Description                                                                       | Example                     | 
====================================================================================================================================
| Document Node  | The root node of the document.                                                    | The entire HTML document.   | 
------------------------------------------------------------------------------------------------------------------------------------
| Element Node   | Represents an HTML element and its content.                                       | <div>, <p>, <h1>            |
------------------------------------------------------------------------------------------------------------------------------------ 
| Text Node      | Contains the text within an element.                                              | The words inside a <p> tag. |
------------------------------------------------------------------------------------------------------------------------------------ 
| Attribute Node | Represents the attributes of an element; accessed as properties of element nodes. | id="header", class="menu"   |
------------------------------------------------------------------------------------------------------------------------------------ 
| Comment Node   | Contains comments within the source code.                                         | <!-- This is a comment -->  | 
------------------------------------------------------------------------------------------------------------------------------------

Each of these node types plays a unique role when you want to traverse or manipulate the document directly using JavaScript.

                 ---------------------------------------xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx---------------------------

3.Accessing and Manipulating DOM Nodes
=======================================
JavaScript provides a variety of methods to access and change DOM nodes. Here are some common methods:

i)Selecting Elements:-
---------------------

1) document.getElementById("id") – Selects an element by its ID.
2) document.getElementsByClassName("class") – Selects elements by their class name.
3) document.querySelector("selector") – Uses CSS selectors to find a single element.
4) document.querySelectorAll("selector") – Uses CSS selectors to find all matching elements.


ii)Modifying Elements:- 
 ---------------------

1) element.textContent – Gets/sets the text content.
2) element.innerHTML – Gets/sets the HTML inside the element.
3) element.style – Applies inline CSS styles.
4) element.classList.add("className") or classList.remove("className") – Modifies CSS classes.


*/

// first we want select parant element to by using any think like query selector, etc..

const parent=document.querySelector('.parent');

console.log(parent.children);

// now it all stord in array we can access children by index

// example

const child1=parent.children[0];
const child2=parent.children[1];
const child3=parent.children[2];
const child4=parent.children[3];

child1.style.color="red";

// in this we see how to access parent to childrens

//next we going to access child to parent

const child=document.querySelector('.child');

console.log(child);

console.log(child.parentElement);

// now going to style parent by access by child

const chiToPar=child.parentElement;

chiToPar.style.border="2px solid #000";
chiToPar.style.borderRadius="10px";
chiToPar.style.padding="10px";
chiToPar.style.backgroundColor="violet";

// now we going access the firstelement child and last element child and next sibiling child.

let outPut;

outPut=parent.firstElementChild;

outPut=parent.lastElementChild;

const thirdChild=parent.querySelector(':nth-child(3)');

outPut=thirdChild.nextElementSibling;

outPut=thirdChild.previousElementSibling;


//we known parentElement but we don't parentNode and childNodes.


console.log(child1.parentNode);// same as parentElement

console.log(parent.childNodes);// Output: [text, div.child, text, div.child, text, div.child, text, div.child, text]

//we see new thing is txt node inside the parent nodes that becase space in the tag.

//we can access the childNode like array 

//example

outPut=parent.childNodes[5].style.backgroundColor="#fff";

outPut=parent.childNodes[0];// #text

//we also set textContent

parent.childNodes[0].textContent="First child";

console.log(outPut);







