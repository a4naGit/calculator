const num = document.querySelectorAll("#num-btn");
const digitA = document.getElementById('digitA');
const digitB = document.getElementById('digitB');
const display = document.getElementById('display');
const result = document.getElementById('equal');
const clear = document.getElementById('clear');

// use these to update display
let a;
let b;
let operator;


//select all num buttons and when clicked call function a and function b
num.forEach((btn) => {
  btn.addEventListener("click", () => {
    a = Number(btn.value);
    
    updateAVar(digitA);
    console.log(a);
  
  });
});

// add
function add(a, b, operator) {
  operator = a + b;
  return operator;
}
// sub
function sub(a, b, operator) {
  operator = b - a;
  return operator;
}
// mul
function mul(a, b, operator) {
  operator = a * b;
  return operator;
}
// div
function div(a, b, operator) {
  operator = a / b;
  return operator;
}

//calls ONE of the above functions on the NUMBERS
function operate(a, b, add, sub, mul, div) {
  
  let plus = add(a, b);
  let minus = sub(a, b);
  let multiply = mul(a, b);
  let divide = div(a, b);

}

// when a num btn is clicked
// update one digit
// use functions to call

function updateAVar(digitA) {
   
   digitA.textContent = `${a}`;
}
