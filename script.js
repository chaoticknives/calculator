// -----------variables
let num1 = "";
let num2 = "";
let operator = undefined;
let isEqual = false;

let sum; //addition
let difference; //subtraction
let product; //multiplication
let quotient; //division

const display = document.querySelector(".display")
const digits = document.querySelectorAll(".digitBtn");
const clear = document.querySelector("#clearBtn");
const backspace = document.querySelector("#backspaceBtn");
const operators = document.querySelectorAll(".operatorBtn");
const smiley = document.querySelector("#smileyBtn");
const decimal = document.querySelector("#decimalBtn");
const equals = document.querySelector("#equalBtn");

function createEquation () {
    while operator === undefined (
        getNumOne();
    )

    console.log("Num1 final: " + num1);
    console.log("Operator: " + operator);
}

function getNumOne() {
    digits.forEach(element => {
        element.addEventListener('click', () => {
            console.log("Display.value start: " + display.textContent);
            console.log("Num1 start: " + num1);
            display.textContent += element.textContent;
            num1 = display.textContent;
            console.log("Display.value end: " + display.textContent);
            console.log("Num1 end: " + num1);
        });
    });
}

operators.forEach (element => {
    element.addEventListener('click', () =>{
        console.log("Operator start: " + operator);
        display.textContent = element.textContent;
        operator = display.textContent;
        console.log("Operator end: " + operator);
    });
});

// ------------- operations functions
function addition (num1, num2) {
    sum = num1 + num2;
    return sum;
}

function subtraction (num1, num2) {
    difference = num1 - num2;
    return difference;
}

function multiplication (num1, num2) {
    product = num1 * num2;
    return product;
}

function division (num1, num2) {
    quotient = num1 / num2;
    return quotient;
}

function operate (operator, num1, num2) {
    if (operator === "+") {
        return addition(num1, num2);
    }
    else if (operator === "-") {
        return subtraction (num1, num2);
    }
    else if (operator === "*") {
        return multiplication(num1, num2);
    }
    else if (operator === "/") {
        return division(num1, num2);
    }
}

/* document.querySelectorAll('button').forEach(element => {
    element.addEventListener('click', () => {
        buttonChoice(element.textContent);
    });
});

function buttonChoice(input) {
    console.log("button pressed: " + input);

} */

//console.log(operate("+", 10, 5));
//console.log(operate("-", 10, 5));
//console.log(operate("*", 10, 5));
//console.log(operate("/", 10, 5));