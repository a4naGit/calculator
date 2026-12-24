const num = document.querySelectorAll("#num-btn");

//select all num buttons and when clicked call function a and function b
num.forEach((btn) => {
  btn.addEventListener("click", () => (updateAVar(), updateBVar()));
});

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
  divided = a / b;
  return divided;
}

//calls ONE of the above functions on the NUMBERS
function operate(a, b, operator, result) {
  result = operator(a, b);
  return result;
}

// a function that 'updates' a variable(from 4 functions) when a num(button) is clicked and update display(div) to show num
function updateAVar() {}

// a function that updates b variable when a number is clicked and update display to show num
function updateBVar() {}

console.log(operate(2, 200));
