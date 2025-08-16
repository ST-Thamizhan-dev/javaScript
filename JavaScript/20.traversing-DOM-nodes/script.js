//Travresing dom node
//===================
/*

iii) Creating and Repalce and Removing Nodes:- 
----------------------------------

1) document.createElement("tagName") – Creates a new element.
2) parentNode.appendChild(newElement) – Adds the new element as a child.
3) parentNode.replaceChild(newElement,which element we going to replace)
4) parentNode.removeChild(childElement) – Removes an element.

iv)Attributes
--------------

1) document.getAttribute("a") - ues can see all attributes in that selected element
2) document.setAttribute("attribute name","attribute value")


*/

//example for creat element

let div=document.createElement('div');
div.style.width="200px";
div.style.height="200px";
div.style.backgroundColor="teal";
div.style.display="inline-block";
div.textContent="hello";

/*Possible Reasons:
- Baseline Alignment Issue: inline-block elements align to the text's baseline by default. Since the first div has text and the second doesn’t, the browser aligns them based on text rather than their box edges, causing the second div to move downward.
- Content Expansion: If the text inside the div increases its height slightly, it may push nearby elements down.
- Whitespace & Line Breaks: If there's an extra space or line break in the markup, especially around the div tags, that might affect positioning.
- Font Size Differences: If the font size is large or different from the default, the alignment may be thrown off.
*/

//so we used verticalAlign.

div.style.verticalAlign = "top";


console.log(div);// we create a div but it not comes in webpage

// now we going to appent that div to webpage

document.body.appendChild(div);// document.body is reffer we going to that element in the html 

//we creat anothe div and appent to webpage

let div1=document.createElement('div');
div1.style.width="200px";
div1.style.height="200px";
div1.style.backgroundColor="orange";
div1.style.display="inline-block";

document.body.appendChild(div1);


//now we going set attributes

div.setAttribute("class","FirstDiv");// now we add style using style.css


// now we going to get the attribute


console.log(div.getAttribute("class"));//output:FirstDiv


//replace element

//first in going to create new element

let h1=document.createElement('h1');
h1.textContent="Hello world !";
document.body.appendChild(h1);

// next we going to replace that

let h2=document.createElement('h2');
h2.textContent="Hello ST";

// document.body.replaceChild(h2,h1);

//we can also replace directly using replaceWith
h1.replaceWith(h2);


//now we going to remove one element

// we remove and removeChild


document.body.removeChild(div1);//removeChilh in this case we need to access the parent

h2.remove()//remove we no need to access the parent direct element.


