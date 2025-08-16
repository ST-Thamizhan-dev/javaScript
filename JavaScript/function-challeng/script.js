function claculator(num1,num2,operator){
    let res;
    switch (operator) {
        case ("+"):
            res= num1 + num2;
            break;
        case ("-"):
            res= num1-num2;
            break;
        case ("*"):
            res= num1*num2;
            break;
        case ("/"):
            res= num1/num2;
            break;
    
        default:
            res= "error"
    }
    console.log(res);
    return res;
    
}
claculator(2,10,"+");