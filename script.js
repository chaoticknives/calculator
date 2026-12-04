// -----------variables
let num1 = "";
let num2 = "";
let operator = "";
let ifOperator = false;
//let isEqual = false;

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

digits.forEach(element => {
    element.addEventListener('click', () => {
        if (operator === "") {
            display.textContent += element.textContent;
            num1 = Number(display.textContent);
            console.log("Num1 Before Operator: " + num1);
            console.log("Num2 Before Operator: " + num2);
        } else {
            display.textContent = "";
            display.textContent += element.textContent;
            num2 = Number(display.textContent);
            console.log("Num1 Before Operator: " + num1);
            console.log("Num2 Before Operator: " + num2);
        }
        });
    });


operators.forEach (element => {
    element.addEventListener('click', () =>{
        console.log("Operator start: " + operator);
        display.textContent = element.textContent;
        operator = display.textContent;
        ifOperator = true;
        console.log("Operator end: " + operator);
    });
});

equals.addEventListener('click', () => {
    if (num1 === "" && num2 === "" && operator === "") {
        console.log("Error!");
    } else {
        operate(num1, num2, operator);
    }
});


/* operators.forEach (element => {
    element.addEventListener('click', () =>{
        console.log("Operator start: " + operator);
        display.textContent = element.textContent;
        operator = display.textContent;
        ifOperator = true;
        console.log("Operator end: " + operator);
    });
}); */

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

//console.log(operate("+", 10, 5));
//console.log(operate("-", 10, 5));
//console.log(operate("*", 10, 5));
//console.log(operate("/", 10, 5));