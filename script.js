function add(num, num1) {
    return num + num1;
}

function subtract(num, num1) {
    return num - num1;
}
function multiply(num, num1) {
    return num * num1;
}
function division(num, num1) {
    return num / num1;
}

let number1;
let operator;
let number2;

function operate(number1, operator, number2) {
    if(operator == "+") {
        return add(number1, number2);
    }
    else if(operator == "-") {
        return subtract(number1, number2);
    }
    else if(operator == "*") {
        return multiply(number1, number2);
    }
    else if(operator == "/") {
        return division(number1, number2);
    }
}

console.log(operate(4,"+",5));
console.log(operate(6,"-",5));
console.log(operate(4,"*",5));
console.log(operate(20,"/",5));