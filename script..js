//select all num buttons and when clicked call function a and function b
const digit = document.querySelectorAll('#num-btn');



digit.addEventListener('click', () => (updateAVar(), updateBVar()));

// add
function add(a, b, added) {
    added = a + b;
    return added;
}
// sub
function sub(a, b, subtracted) {
    subtracted = b - a;
    return subtracted;
}
// mul
function mul(a, b, multiplied) {
    multiplied = a * b;
    return multiplied;
}
// div
function div(a, b, divided) {
    divided = a/b;
    return divided;
}

//calls ONE of the above functions on the NUMBERS
function operate(num1, num2, operator) {
    operator = add(num1, num2);
    operator = sub(num1, num2);
    operator = mul(num1, num2);
    operator = div(num1, num2);
    return operator;
}

// Create the functions that  update one of your number variables when the calculator’s num buttons are clicked.



// a function that 'updates' a variable(from 4 functions) when a num(button) is clicked and update display(div) to show num
function updateAVar() {}

// a function that updates b variable when a number is clicked and update display to show num
function updateBVar() {}

console.log(operate(2, 200));