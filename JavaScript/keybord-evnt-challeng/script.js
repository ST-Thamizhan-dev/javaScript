let input= document.querySelector('input').onkeydown=findkey;

function findkey(e){
    // let d=input.value;
    document.querySelector('#code').value=e.code;
    document.querySelector('#keycode').value=e.keyCode;
}


let myNum=12;
let binary='';
for (let index = myNum;index>0  ; index=Math.floor(index/2)) {
    let st=index%2
    binary=st+binary;
}
console.log(binary);

