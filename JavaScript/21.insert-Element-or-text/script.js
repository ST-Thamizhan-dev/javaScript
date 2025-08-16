//insertAdjacentElemet

// here we creat a element and insert it.

function insertBeforeElement(){
    let tEle=document.querySelector('li');
    let neli=document.createElement('li');
    neli.textContent="st";
    tEle.insertAdjacentElement('beforebegin',neli);
}

insertBeforeElement()
//insertAdjacentText

//here we no need to create text or element

function insertTxt(){
    let firstli=document.querySelector('li');
    firstli.insertAdjacentText('beforeend',' thamizhan');
}

insertTxt()
//insertAdjacentHTML

// here also no need to creat element

function insertHtml(){
    let firstli=document.querySelector('li');
    firstli.insertAdjacentHTML('beforeend',`<button class="remove-item btn-link text-red">
            <i class="fa-solid fa-xmark"></i>
          </button>`);
}

insertHtml()
//insertBefore

// it similer to appendChild but one differnt is in append we add the element in last . using insertBefore  we append the where ever we want.

//here we want to select the parent and add that element
function insertBefore(){
    let parent=document.querySelector('ul');
    //we want creat element to add
    let li=document.createElement('li');
    li.innerHTML=`Mango juice
          <button class="remove-item btn-link text-red">
            <i class="fa-solid fa-xmark"></i>
          </button>`;
    // before add the element we want set were we going to add
    let third=parent.querySelector('li:nth-child(3)');
    //now we going to add the element

    parent.insertBefore(li,third);
}


insertBefore()
//we can add that using this 

/*

1.beforebegin
example:
beforebegin<p>

2.afterbegin
example:
<p>"afterbegin" content</p>

3.beforeend
example:
<p>content in last "beforeend"</p>

4.afterend
example:
</p>afterend

*/