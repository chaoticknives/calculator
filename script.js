// -----------variables
let num1 = "";
let num2 = "";
let operator = "";
//let ifOperator = false;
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
        } else {
            display.textContent = "";
            display.textContent += element.textContent;
            num2 = Number(display.textContent);
        }
        });
    });


operators.forEach (element => {
    element.addEventListener('click', () =>{
        display.textContent = element.textContent;
        operator = display.textContent;
        ifOperator = true;
    });
});

equals.addEventListener('click', () => {
    if (num1 === "" && num2 === "" && operator === "") {
        console.log("Error!");
    } else {
        if (typeof num1 === "numer") {
            console.log("num1 is not a number");
        } else {
            console.log("num1 is a number")
        }

        if (typeof num2 === "numer") {
            console.log("num1 is not a number");
        } else {
            console.log("num1 is a number")
        }

        if (operator === "+") {
            console.log("is a plus");
        } else {
            console.log("fuck");
        }

        console.log("Num1: " + num1);
        console.log("Num2: " + num2);
        console.log("Operator: " + operator);
        console.log("Equation: " + num1 + " " + operator + " " + num2 + " = " + operate(operator, num1, num2));
    }
});

// ------------- operations functions
function addition (num1, num2) {
    sum = num1 + num2;
    return sum;
    console.log("Sum: " + sum);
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
        display.textContent = addition(num1, num2);
        return addition(num1, num2);
    }
    else if (operator === "-") {
        display.textContent = subtraction(num1, num2);
        return subtraction (num1, num2);
    }
    else if (operator === "*") {
        display.textContent = multiplication(num1, num2);
        return multiplication(num1, num2);
    }
    else if (operator === "/") {
        display.textContent = division(num1, num2);
        return division(num1, num2);
    }
}

//console.log(operate("+", 10, 5));
//console.log(operate("-", 10, 5));
//console.log(operate("*", 10, 5));
//console.log(operate("/", 10, 5));