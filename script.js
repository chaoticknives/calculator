/* console log tests
console.log("Num1: " + num1);
console.log("Num2: " + num2);
console.log("Operator: " + operator);
*/

// -----------variables
let num1 = "";
let num2 = "";
let operator = "";
let isOperatorUsed = false;
let isEqualUsed = false;
let isDecimalUsed = false;
let isSmileyUsed = false;

let sum; //addition
let difference; //subtraction
let product; //multiplication
let quotient; //division

const display = document.querySelector(".display");
const fullDisplay = document.querySelector(".fullDisplay");
const digits = document.querySelectorAll(".digitBtn");
const clear = document.querySelector("#clearBtn");
const operators = document.querySelectorAll(".operatorBtn");
const smiley = document.querySelector("#smileyBtn");
const decimal = document.querySelector("#decimalBtn");
const equals = document.querySelector("#equalBtn");

digits.forEach(element => {
    element.addEventListener('click', () => {
        if (operator === "") {

            if (isSmileyUsed === true) {
                display.textContent = "";
                fullDisplay.textContent = "";
                isEqualUsed = false;
            }
            //allows user to do new equation w/o clearing
            if (isEqualUsed === true) {
                display.textContent = "";
                fullDisplay.textContent = "";
                isEqualUsed = false;
            }

            display.textContent += element.textContent;
            fullDisplay.textContent += element.textContent;
            num1 = Number(display.textContent);
        } else {
            // clearing operator from display
            if (isOperatorUsed === true) {
                display.textContent = "";
                isOperatorUsed = false;
            }

            fullDisplay.textContent += element.textContent;
            display.textContent += element.textContent;
            num2 = Number(display.textContent);
        }
    });
});

decimal.addEventListener('click', () => {
    if (isOperatorUsed === true) {
        display.textContent = "";
        isOperatorUsed = false;
    }

    fullDisplay.textContent += decimal.textContent;
    display.textContent += decimal.textContent;
    isDecimalUsed = true;
});


operators.forEach (element => {
    element.addEventListener('click', () => {
        // allows multi step operation
        if (num1 != "" && operator != "" && num2 != "") {
            num1 = Number(operate(operator, num1, num2));
            display.textContent = num1 + operator;
            num2 = "";
            operator = "";
        }
        operator = element.textContent;
        fullDisplay.textContent += element.textContent;
        display.textContent = element.textContent; 
        isOperatorUsed = true;
    });
});

equals.addEventListener('click', () => {

    if (num2 === 0) {
        display.textContent = "Error!";
        num1 = "";
        num2 = "";
        operator = "";
        isEqualUsed = true;
    } 
    if (num1 != "" && operator != "" && num2 != "") {
        operate(operator, num1, num2);
        num1 = "";
        num2 = "";
        operator = "";
     {} isEqualUsed = true;
    }
});

clear.addEventListener('click', () => {
    num1 = "";
    num2 = "";
    operator = "";
    fullDisplay.textContent = "";
    display.textContent = "";
});

smiley.addEventListener('click', () => {
    display.textContent = ":D"; 
    num1 = "";
    num2 = "";
    operator = "";
    isSmileyUsed = true;
});

// ------------- operations functions
function addition (num1, num2) {
    sum = num1 + num2;
    return sum.toFixed(5);
}

function subtraction (num1, num2) {
    difference = num1 - num2;
    return difference.toFixed(5);
}

function multiplication (num1, num2) {
    product = num1 * num2;
    return product.toFixed(5);
}

function division (num1, num2) {
    quotient = num1 / num2;
    return quotient.toFixed(5);
}

function operate (operator, num1, num2) {
    switch(operator) {
        case "+":
            display.textContent = addition(num1, num2);
            console.log(addition(num1, num2));
            fullDisplay.textContent += "=" + addition(num1, num2);
            return addition(num1, num2);
            break;
        case "-":
            display.textContent = subtraction(num1, num2);
            fullDisplay.textContent += "=" + subtraction(num1, num2);
            return subtraction(num1, num2);
            break;
        case "*":
            display.textContent = multiplication(num1, num2);
            fullDisplay.textContent += "=" + multiplication(num1, num2);
            return multiplication(num1, num2);
            break;
        case "/":
            display.textContent = division(num1, num2);
            fullDisplay.textContent += "=" + division(num1, num2);
            return division(num1, num2);
            break;
    }
}