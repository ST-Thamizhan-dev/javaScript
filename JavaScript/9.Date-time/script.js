// date and time in js
//---------------------

/*

syntax to date 
--------------

let variable= new Date();

month =jan as 0 dec as 11 the month treater as 0 to 11

day=0 to 6 , 1=monday

date format

let date= new Date(year,month,date,hours,minutes,seconds,ms);

*/

let d= new Date();// the type of date is object.


console.log(typeof d);// output:objet

console.log(d.getDate());// u get current date 

console.log(d.getFullYear());// u get current year

console.log(d.getMonth());//u get the current month in term 0 to 11

console.log(d.getHours());//u get the current hours is 0 to 23

console.log(d.getMinutes());//u get current minutes

console.log(d.getSeconds());// u get current seconds

console.log(d.getMilliseconds());// u get current milliseconds


//challenge to find 13 in friday 

let pstart=Date.now();


function findDate(start,end) {

    let count=0;
    let a=new Array();

    for (let i = start; i <= end; i++) {
        for (let j = 0; j <=11; j++) {
            let date=new Date(i,j,13);
            if (date.getDay()==5){
                a.push({date:date.getDate(),
                    month:date.getMonth()+1,
                    year:date.getFullYear()});
                count++;
                
            }            
        }
        
    }
    console.log(count);
    console.log(a);
    
}
findDate(2023,2024);

let pend=Date.now()

console.log("total time taken for this function ",(pend-pstart).toFixed(4),"ms");

d=d.toString();
console.log(d);

//formate we use for date .

d=new Date("2025-05-21T12:30:00");//T used for set time is date.
console.log(d);

d=new Date("05/22/2025 12:40")
console.log(d);

d=new Date(2025,4,23,12,45,0);

console.log(d);


// how to access local time in js

d=d.toLocaleString("default",{
    year:"numeric",
    month:"short",
    day:"numeric",
    weekday:"long",
    hour:"numeric",
    minute:"numeric",
    second:"numeric",
    // timeZone:""

})

console.log(d);







