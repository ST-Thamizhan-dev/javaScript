// we going to create a global variable 

const user =" st thamizhan";

function greet(){
    console.log("good day",user);
    
}

greet();

//function challenge

const getCelsius=(f)=>(f-32)*5/9;

console.log(getCelsius(40));

const minMax=(arr)=>{
    let newarr={min:Math.min(...arr),max:Math.max(...arr)};
    return newarr;
};
console.log(minMax([1,2,3,4,5]));

(function (l,w){
    console.log(`the are of the redtangle with a length of ${l},and the width of ${w} is`,l*w);
    
})(10,5);
